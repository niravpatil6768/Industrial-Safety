import http from 'http';
import app from './app';

const port: number = parseInt(process.env.PORT || '3000');
const server = http.createServer(app);

server.listen(port, () => {
    console.log(`🚀 Server is running on port ${port}`);
});
