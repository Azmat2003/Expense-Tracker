import cookieParser from 'cookie-parser';
import express from 'express';

const app = express();


// Middlewares
app.use(express.json())
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

export default app;