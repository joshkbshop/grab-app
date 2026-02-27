module.exports = {
  apps: [
    {
      name: "client",
      script: "pnpm",
      args: "start",
      watch: false, // disable watch in production
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
