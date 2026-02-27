module.exports = {
  apps: [
    {
      name: "asm-express",
      script: "pnpm",
      args: "start",
      watch: false, // disable watch in production
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
