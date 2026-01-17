import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Custom plugin to bridge browser logs to the CLI terminal
const terminalLogger = () => ({
  name: 'terminal-logger',
  configureServer(server: any) {
    server.middlewares.use((req: any, res: any, next: any) => {
      if (req.url === '/__log' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk: any) => { body += chunk; });
        req.on('end', () => {
          try {
            const { type, message, data } = JSON.parse(body);
            const color = type === 'error' ? '\x1b[31m' : type === 'warn' ? '\x1b[33m' : '\x1b[36m';
            console.log(`${color}[Browser ${type.toUpperCase()}]\x1b[0m ${message}`, data || '');
          } catch (e) {}
          res.end();
        });
      } else {
        next();
      }
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), terminalLogger()],
})
