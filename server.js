const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

let payments = [];

app.get('/', (req,res)=>{
  res.send("Backend ishlayapti 🚀");
});

app.post('/pay', (req,res)=>{
  const { name } = req.body;

  payments.push({
    name,
    status:"pending"
  });

  res.json({ success:true });
});

app.get('/payments', (req,res)=>{
  res.json(payments);
});

app.post('/approve', (req,res)=>{
  const { index } = req.body;
  payments[index].status = "approved";
  res.json({ success:true });
});

app.listen(3000, ()=>{
  console.log("Server ishlayapti 🚀");
});