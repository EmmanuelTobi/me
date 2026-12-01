// PM2 config: serves the built site (dist/) with PM2's built-in static server.
//
//   npm run build                    # build the site into dist/
//   pm2 start ecosystem.config.cjs   # start (or: pm2 reload ecosystem.config.cjs after a rebuild)
//   pm2 save && pm2 startup          # keep it running after a server reboot
//
// Change PORT below, or set it on the command line: PORT=8080 pm2 start ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: 'cosmic-profile',
      script: 'serve', // PM2's built-in static file server
      env: {
        PM2_SERVE_PATH: './dist',
        PM2_SERVE_PORT: process.env.PORT || 4173,
        PM2_SERVE_SPA: 'true', // unknown paths fall back to index.html
        NODE_ENV: 'production',
      },
      instances: 1,
      autorestart: true,
      max_restarts: 10,
      restart_delay: 2000,
      max_memory_restart: '200M',
      time: true, // timestamps in `pm2 logs profile`
    },
  ],
}
