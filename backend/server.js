
const express =require('express');
const sequelize=require('./config/db');
const cors=require('cors');
require('dotenv').config();
const app=express();

app.use(cors());

app.use(express.json());

app.get('/',(req,res)=>{
  res.send('coy backend is running');
})
const PORT=process.env.PORT || 7000;

const startServer=async ()=>{
  try{
    await sequelize.authenticate();

    console.log("mysql connected");
    app.listen(PORT,()=>{
      console.log(`server is running on ${PORT}`);
    })
  }
  catch(err){
    console.log('database connection failed',err.message);
  }
}
startServer();