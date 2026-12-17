package main

import (
	"log"
	"net/http"
)

func main() {
	files := http.FileServer(http.Dir("public"))
	server := &http.Server{
		Addr:    ":80",
		Handler: noStore(files),
	}

	log.Printf("Serving public/ on http://0.0.0.0:80")
	if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatal(err)
	}
}

func noStore(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		next.ServeHTTP(w, r)
	})
}
