require('dotenv').config();
const readline = require('readline');
const { io } = require('socket.io-client');

const TOKEN = process.env.CHAT_TOKEN;
const ROOM = 'general';
const SENDER = 'Harmeet';

const socket = io('http://localhost:5000', {
  auth: { token: TOKEN }
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

socket.on('connect', () => {
  console.log(`Connected (${socket.id}). Joining #${ROOM}...`);
  socket.emit('joinRoom', ROOM);
  rl.prompt();
});

socket.on('systemMessage', (data) => {
  console.log(`\n[SYSTEM] ${data.message}`);
  rl.prompt();
});

socket.on('chatMessage', (data) => {
  console.log(`\n[${data.room}] ${data.sender}: ${data.message}`);
  rl.prompt();
});

socket.on('connect_error', (err) => {
  console.error('Connection failed:', err.message);
  process.exit(1);
});

rl.setPrompt(`${SENDER}> `);

rl.on('line', (line) => {
  const text = line.trim();
  if (text) {
    socket.emit('chatMessage', {
      room: ROOM,
      sender: SENDER,
      message: text
    });
  }
  rl.prompt();
});