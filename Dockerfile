FROM golang:alpine AS build

WORKDIR /src
COPY go.mod ./
COPY main.go ./
RUN CGO_ENABLED=0 go build -o /server .

FROM alpine:latest

WORKDIR /app
COPY --from=build /server /server
COPY public/ ./public/
EXPOSE 80
ENTRYPOINT ["/server"]
