package config

import (
	"fmt"
	"os"
	"time"
	_ "time/tzdata"
)

// Config contains the display settings shared with the browser.
type Config struct {
	TimeZone string `json:"timeZone"`
	Locale   string `json:"locale"`
}

// Load reads settings once at startup. Empty values use the defaults.
func Load() (Config, error) {
	cfg := Config{
		TimeZone: valueOrDefault("DASHBOARD_TIME_ZONE", "Asia/Tokyo"),
		Locale:   valueOrDefault("DASHBOARD_LOCALE", "ja-JP"),
	}

	if _, err := time.LoadLocation(cfg.TimeZone); err != nil {
		return Config{}, fmt.Errorf("invalid DASHBOARD_TIME_ZONE %q: %w", cfg.TimeZone, err)
	}

	return cfg, nil
}

func valueOrDefault(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}

	return fallback
}
