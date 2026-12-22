package main

import (
	"flag"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/zawa-kyo/family-dashboard/internal/config"
	"github.com/zawa-kyo/family-dashboard/internal/server"
)

func main() {
	assets := flag.String("assets", "web/dist", "directory containing the built frontend")
	apiOnly := flag.Bool("api-only", false, "run without a frontend build for development")
	flag.Parse()

	cfg, err := config.Load()
	if err != nil {
		log.Fatal(err)
	}

	if !*apiOnly {
		if info, err := os.Stat(*assets); err != nil || !info.IsDir() {
			log.Fatalf("frontend build directory %q not found; run npm run build in web", *assets)
		}
	}

	srv := &http.Server{
		Addr:              "127.0.0.1:8080",
		Handler:           server.NewHandler(cfg, os.DirFS(*assets)),
		ReadHeaderTimeout: 5 * time.Second,
	}

	log.Printf("dashboard listening on http://%s", srv.Addr)
	log.Fatal(srv.ListenAndServe())
}
