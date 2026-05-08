export const appConfig = () => ({
    app: {
        port: Number(process.env.APP_PORT ?? 3000),
        prefix: process.env.APP_PREFIX ?? 'api/v1',
    },
});