
const express =require('express');
const sequelize=require('./config/db');
const {User,Swipe,Match}=require('./models/Association');
const feedRoutes=require('./routes/feedRoutes');
const swipeRoutes=require('./routes/swipeRoutes');
const matchRoutes = require("./routes/matchRoutes");
const cors=require('cors');
require('dotenv').config();
const app=express();

app.use(cors());

app.use(express.json());

app.get('/',(req,res)=>{
  res.send('coy backend is running');
})
app.use('/feed',feedRoutes);
app.use('/swipe',swipeRoutes);
app.use("/matches", matchRoutes);
const PORT=process.env.PORT || 7000;

const startServer=async ()=>{
  try{
    await sequelize.authenticate();

    console.log("mysql connected");
    await sequelize.sync();
    console.log("all models has been synced");
    app.listen(PORT,()=>{
      console.log(`server is running on ${PORT}`);
    })
  }
  catch(err){
    console.log('database connection failed',err.message);
  }
}
startServer();