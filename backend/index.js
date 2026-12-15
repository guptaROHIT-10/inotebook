require('dotenv').config({ path: './backend/.env' });

const connectToMongo = require('./db');

const express = require('express')
connectToMongo();


const app = express();

app.set('trust proxy', 1);

const port =  3000 || process.env.REACT_APP_API_URL;
// const port = 3000;
const cors = require('cors')
const cookieParser = require('cookie-parser');

app.use(cors({
    origin: [
        "http://localhost:5001",
        "https://inotebook-nine-woad.vercel.app"
    ],
    credentials: true
}));
app.use(cookieParser());
app.use(express.json())

//Avilable Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));


app.listen(port, () => {
  console.log(`i-Notebook Backend listening on port http://localhost:${port}`)
})
