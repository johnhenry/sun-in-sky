# Deployment

The public copy is at https://sun-in-sky.johnhenry.me.

## Publishing that site

Commit your changes, then run:

```bash
./deploy.sh
```

It builds `dist/` and uploads it to the host that serves the site. It needs SSH access to that host; set `DEPLOY_HOST` to override the default.

## Hosting your own copy

The build is a folder of static files that expects to be served from the root of a domain.

```bash
npm ci
npm run build
```

Upload the contents of `dist/` to any static web host. To serve from a sub-path, set `base` in `vite.config.js`.

Location, the camera and motion sensors (used by "Here" and the AR Sun Finder) only work over HTTPS or on `localhost`.
