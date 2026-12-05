import 'dotenv/config';
import app from './src/app.js';
import connectDB from './src/configs/db.js';

const PORT = process.env.PORT || 3000;
async function startServer(){
    try{
        // 1. connect db
        await connectDB();

        // 2. start server
        app.listen(PORT, ()=>{
            console.log("App running on...", PORT);
        })
    }
    catch(err){
        console.log("err", err.message);
    }
}

startServer();