package tests

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

func TestSecretHook(t *testing.T) {
	project, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	// go test may use either the repository root or the test directory.
	if filepath.Base(project) == "tests" {
		project = filepath.Dir(project)
	}

	tool := func(name string) string {
		t.Helper()
		cmd := exec.Command("mise", "which", name)
		cmd.Dir = project
		out, err := cmd.Output()
		if err != nil {
			t.Fatalf("find %s: %v", name, err)
		}
		return strings.TrimSpace(string(out))
	}
	hk, scanner := tool("hk"), tool("betterleaks")
	dir := t.TempDir()
	for _, name := range []string{"hk.pkl", ".betterleaks.toml"} {
		data, err := os.ReadFile(filepath.Join(project, name))
		if err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(dir, name), data, 0o600); err != nil {
			t.Fatal(err)
		}
	}
	t.Setenv("PATH", strings.Join([]string{filepath.Dir(hk), filepath.Dir(scanner), os.Getenv("PATH")}, string(os.PathListSeparator)))
	t.Setenv("GIT_CONFIG_GLOBAL", os.DevNull)
	t.Setenv("GIT_CONFIG_NOSYSTEM", "1")
	t.Setenv("XDG_CACHE_HOME", filepath.Join(dir, "cache"))

	run := func(wantSuccess bool, name string, args ...string) string {
		t.Helper()
		cmd := exec.Command(name, args...)
		cmd.Dir = dir
		out, err := cmd.CombinedOutput()
		if (err == nil) != wantSuccess {
			t.Fatalf("%s %v: unexpected result: %v\n%s", name, args, err, out)
		}
		return string(out)
	}
	write := func(name, content string) {
		t.Helper()
		if err := os.WriteFile(filepath.Join(dir, name), []byte(content), 0o600); err != nil {
			t.Fatal(err)
		}
	}
	commit := func(wantSuccess bool, message string) string {
		t.Helper()
		return run(wantSuccess, "git", "commit", "-qm", message)
	}

	run(true, "git", "init", "-q")
	run(true, "git", "config", "user.name", "Test")
	run(true, "git", "config", "user.email", "test@example.invalid")
	run(true, hk, "install", "--force-local")
	write("example.txt", "ordinary text\n")
	run(true, "git", "add", "example.txt")
	commit(true, "baseline")

	feed := "https://" + "feed.piyolog.com/v1/feed/24h/fakefeed/" + "fakesecret123456789"
	write("example.txt", feed+"\n")
	run(true, "git", "add", "example.txt")
	write("example.txt", "ordinary text\n")
	out := commit(false, "staged fixture")
	if !strings.Contains(out, "piyolog-feed-url") || strings.Contains(out, "fakesecret123456789") {
		t.Fatal("staged feed was not detected or output was not redacted")
	}

	write("example.txt", "safe staged text\n")
	run(true, "git", "add", "example.txt")
	write("example.txt", feed+"\n")
	commit(true, "safe staged fixture")
	data, err := os.ReadFile(filepath.Join(dir, "example.txt"))
	if err != nil || string(data) != feed+"\n" {
		t.Fatal("hook changed unstaged work")
	}

	write("new.txt", feed+"\n")
	run(true, "git", "add", "new.txt")
	commit(false, "new staged fixture")
	write("new.txt", "https://"+"feed.piyolog.com/v1/feed/{period}/{feed_id}/{secret}\n")
	run(true, "git", "add", "new.txt")
	commit(true, "placeholder")

	write("new.txt", "token="+"ghp_"+"Ab12Cd34Ef56Gh78Ij90Kl12Mn34Op56Qr78\n")
	run(true, "git", "add", "new.txt")
	commit(false, "token fixture")

	blocker := filepath.Join(dir, "missing-tool")
	if err := os.Mkdir(blocker, 0o700); err != nil {
		t.Fatal(err)
	}
	falseBin, err := exec.LookPath("false")
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(falseBin, filepath.Join(blocker, "betterleaks")); err != nil {
		t.Fatal(err)
	}
	t.Setenv("PATH", blocker+string(os.PathListSeparator)+os.Getenv("PATH"))
	write("new.txt", "ordinary change\n")
	run(true, "git", "add", "new.txt")
	commit(false, "missing scanner")
}
