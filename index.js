const express = require('express')
const http = require('http');
const path = require('path');

const app = express()

app.use(express.static(path.join(__dirname, 'public')));
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
server.listen(PORT, ()=>{
  console.log(`Server listening on http://localhost:${PORT}`)
})

require('./server/websocket')(server);