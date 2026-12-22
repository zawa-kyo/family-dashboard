package config

import "testing"

func TestLoad(t *testing.T) {
	t.Setenv("DASHBOARD_TIME_ZONE", "")
	t.Setenv("DASHBOARD_LOCALE", "")

	cfg, err := Load()
	if err != nil || cfg.TimeZone != "Asia/Tokyo" || cfg.Locale != "ja-JP" {
		t.Fatalf("default settings = %+v, error = %v", cfg, err)
	}

	t.Setenv("DASHBOARD_TIME_ZONE", "America/New_York")
	t.Setenv("DASHBOARD_LOCALE", "en-US")
	cfg, err = Load()
	if err != nil || cfg.TimeZone != "America/New_York" || cfg.Locale != "en-US" {
		t.Fatalf("overridden settings = %+v, error = %v", cfg, err)
	}

	t.Setenv("DASHBOARD_TIME_ZONE", "not/a-timezone")
	if _, err := Load(); err == nil {
		t.Fatal("invalid time zone accepted")
	}
}
