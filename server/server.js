import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import taskRouter from './routes/taskRoutes.js';

const app = express();
const port = process.env.PORT || 4000;


app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/tasks', taskRouter);

app.use((req, res)=>{
    res.send("API IS WORKING....")
})


app.listen(port, ()=>{
    console.log(`server is running on port ${port}`)
})