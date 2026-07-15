export default () => ({
  port: parseInt(process.env.PORT ?? '8080', 10),
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:4200',
  jwt: {
    secret: process.env.JWT_SECRET ?? 'lion-hub-dev-secret-change-me',
    expiresIn: parseInt(process.env.JWT_EXPIRES_IN ?? '3600', 10),
  },
});
