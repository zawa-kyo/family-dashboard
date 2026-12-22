package server

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"testing/fstest"

	"github.com/zawa-kyo/family-dashboard/internal/config"
)

func TestHandler(t *testing.T) {
	assets := fstest.MapFS{
		"index.html":    &fstest.MapFile{Data: []byte("<h1>Dashboard</h1>")},
		"assets/app.js": &fstest.MapFile{Data: []byte("console.log('ok')")},
	}

	handler := NewHandler(config.Config{TimeZone: "Asia/Tokyo", Locale: "ja-JP"}, assets)

	for _, tc := range []struct {
		path     string
		status   int
		contains string
	}{
		{"/", http.StatusOK, "Dashboard"},
		{"/assets/app.js", http.StatusOK, "console.log"},
		{"/missing.js", http.StatusNotFound, ""},
		{"/assets/", http.StatusNotFound, ""},
		{"/api/missing", http.StatusNotFound, ""},
	} {
		t.Run(tc.path, func(t *testing.T) {
			w := httptest.NewRecorder()
			handler.ServeHTTP(w, httptest.NewRequest(http.MethodGet, tc.path, nil))
			if w.Code != tc.status || !strings.Contains(w.Body.String(), tc.contains) {
				t.Fatalf("status = %d, body = %q", w.Code, w.Body.String())
			}
		})
	}

	w := httptest.NewRecorder()
	handler.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/api/config", nil))

	var got config.Config
	if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil || w.Code != http.StatusOK || got.TimeZone != "Asia/Tokyo" || got.Locale != "ja-JP" || w.Header().Get("Cache-Control") != "no-store" {
		t.Fatalf("config response = %s, status = %d, error = %v", w.Body.String(), w.Code, err)
	}
}
