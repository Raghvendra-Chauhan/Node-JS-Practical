const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const logfile = path.join(__dirname, 'visitors.log');
const backupfile = path.join(__dirname, 'backup.log');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;
    const sendJson = (data) => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    };
     uhconst sendText = (text, statusCode = 200) => {
        res.writeHead(statusCode, { 'Content-Type': 'text/plain' });
        res.end(text);
    };


    if (url === '/updateuser' && method === 'GET') {
        const timestamp = new Date().toISOString();
        const logEntry = `Visitor at ${timestamp}\n`;
        
        fs.appendFile(logfile, logEntry, (err) => {
            if (err) return sendText('Error writing log', 500);
            sendText(`Log updated: ${timestamp}`);
        });
    }                

    else if (url === '/savelog' && method === 'GET') {
        fs.readFile(logfile, 'utf8', (err, data) => {
            if (err) return sendText('Log empty or not found.', 404);
            sendText(data);
        });
    }                
  
    else if (url === '/backup' && method === 'POST') {
        fs.copyFile(logile, backupfile, (err) => {
            if (err) return sendText('Error backing up log.', 500);
            sendText('Backup created successfully: backup.log');
        });
    }                

    else if (url === '/clearlog' && method === 'GET') {
        fs.writeFile(logfile, '', (err) => {
            if (err) return sendText('Error clearing log.', 500);
            sendText('visitors.log cleared.');
        });
    }                
    
    else if (url === '/serverInfo' && method === 'GET') {
        const info = {
            platform: os.platform(),
            release: os.release(),
            memory: `${Math.round(os.freemem() / 1024 / 1024)}MB free / ${Math.round(os.totalmem() / 1024 / 1024)}MB total`,
            uptime: `${Math.round(os.uptime() / 60)} minutes`
        };
        sendJson(info);
    }                

    else {
        sendText('404 Not Found', 404);
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
