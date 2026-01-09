const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const routerss = require('./routes/user.routes')
const router = require('./routes/admin.routes');



const app = express();
app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173', 
    credentials: true,            
  })
);
app.use(cookieParser());

app.get('/', (req,res)=>{
  res.json({message: "Hello World"});
})

app.use('/api/user', routerss);
app.use('/api', router);
module.exports = app;