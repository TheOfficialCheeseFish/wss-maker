const express = require('express');
const https = require('https');
const fs = require('fs');
const WebSocket = require('ws');

// Load SSL certificate
const serverOptions = {
    key: fs.readFileSync('privatekey.pem'), // Replace with your key file path
    cert: fs.readFileSync('certificate.pem'), // Replace with your certificate file path
};

// Create an Express app
const app = express();
const server = https.createServer(serverOptions, app);
const wss = new WebSocket.Server({ server });

let clients = [];

// Handle WebSocket connections
wss.on('connection', (ws) => {
    clients.push(ws);
    console.log('New client connected!');

    ws.on('message', (message) => {
        console.log(`Received: ${message}`);
        // Broadcast the message to all clients
        clients.forEach(client => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    ws.on('close', () => {
        console.log('Client disconnected');
        clients = clients.filter(client => client !== ws);
    });
});

// REST API endpoint to create a server (for demonstration)
app.post('/create-server', (req, res) => {
    // Logic to create a server can be implemented here
    // This is just a placeholder response
    res.send({ message: 'Server created successfully!' });
});

// Start the server
const PORT = 443; // or any other port
server.listen(PORT, () => {
    console.log(`WSS server is running on https://localhost:${PORT}`);
});
