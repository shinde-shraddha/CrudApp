const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Item = require('./models/Item');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/crudDB",{
    useNewUrlParser:true,
    useUnifiedTopology:true,
})
.then(()=>console.log("MongoDB Connected"))
.catch(()=>console.log("MongoDB Not Connected",err));

// app.get("/",(req,res) => {
//     res.send("Hello, backend is running");
// })

app.get("/api/items",async (req,res)=>{
    const items = await Item.find();
    res.json(items); 
})

app.post("/api/items",async(req,res)=>{
    const newItem = new Item({name:req.body.name});
    await newItem.save();
    res.json(newItem);
})

app.put("/api/items/:id", async(req,res)=>{
    const ItemUpdate = await Item.findByIdAndUpdate(
        req.params.id,
        {name:req.body.name},
        {new:true},
    );
    res.json(ItemUpdate);
})


app.delete("/api/items/:id",async(req,res)=>{
    await Item.findByIdAndDelete(req.params.id);
    res.json({message:"Item deleted"});
})
app.listen(PORT,()=> console.log(`server is running at the http://localhost:${PORT}`));