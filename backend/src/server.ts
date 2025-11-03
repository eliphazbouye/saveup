import app from './app'
import http from 'http'

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 8000;
const server = http.createServer(app);

const shutdown = (signal: string) => {
    console.log(`${signal} received. Shutting down gracefully...`);
    server.close((err) => {
        if (err) {
            console.error('Error during server shutdown:', err);
            process.exit(1);
        } else {
            console.log('Server has been shut down.');
            process.exit(0);
        }
    });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    shutdown('uncaughtException');
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    shutdown('unhandledRejection');
});


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
