export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10) || 3000,
  database: {
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT ?? '0', 10),
    user: process.env.DATABASE_USER,
    pass: process.env.DATABASE_PASSWORD,
    name: process.env.DATABASE_NAME,
  },
  djamo: {
    apiKey: process.env.DJAMO_API_KEY,
    companyId: process.env.DJAMO_COMPANY_ID,
    baseUrl: process.env.DJAMO_BASE_URL,
  },
});
