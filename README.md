# SweetHome Radio

Small radio web app for home use.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Docker

```bash
docker compose up --build -d
```

Open `http://localhost:3005`, or use `http://<your-local-IP>:3005` from another device on the local network.

Stop the service with:

```bash
docker compose down
```

## Local Server Deploy

On push to `main`, a GitHub Action builds the image and pushes it to `ghcr.io/dnedzelskyi/sweethome-radio:latest`.

On the server, copy `docker-compose.prod.yml` and run:

```bash
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

Stop with:

```bash
docker compose -f docker-compose.prod.yml down
```
