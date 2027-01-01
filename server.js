require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const booksSchema = new mongoose.Schema({
    title:{type:String , required: true, trim: true},
    author:{type : String, required: true, trim:true },
    isbn: {type: String, required:true, unique: true, trim:true},
    publishedYear :{type : Number, required:true},
    availability :{type: String, required:true, enum:["available","checked-out","reserved"],
        default: "available"
    }
});
const Book = mongoose.model('Book',booksSchema);

const membersSchema = new mongoose.Schema({
    name:{ type: String, required: true, trim: true },
    email:{ type: String, required: true, unique: true, trim: true, lowercase: true},
    phone:{type: String, required:true,}
})
const Member = mongoose.model('Member', membersSchema);

app.post("/books", async(req,res)=>{
    const book = await Book.create(req.body);
    res.status(201).json(book);
});
app.get("/books",async(req,res)=>{
    res.json(await Book.find());
});
app.get("/books/:id", async(req,res)=>{
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({error:"Not found"});
    res.json(book);
})
app.put("/books/:id", async(req,res)=>{
    const book = await Book.findByIdAndUpdate(req.params.id,
        {$set: req.body},
        {returnDocument: "after",runValidators: true}
    );
    if(!book) return res.status(404).json({error:"Not found"});
    res.json(book);
});
app.delete("/books/:id", async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: "Not found" });
  res.json({ message: "Book deleted" });
});

app.post("/members", async(req,res)=>{
    const member = await Member.create(req.body);
    res.status(201).json(member);
});
app.get("/members",async(req,res)=>{
    res.json(await Member.find());
});
app.get("/members/:id", async(req,res)=>{
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({error:"Not found"});
    res.json(member);
})
app.put("/members/:id", async(req,res)=>{
    const member = await Member.findByIdAndUpdate(req.params.id,
        {$set: req.body},
        {returnDocument: "after",runValidators: true}
    );
    if(!member) return res.status(404).json({error:"Not found"});
    res.json(member);
});
app.delete("/members/:id", async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id);
  if (!member) return res.status(404).json({ error: "Not found" });
  res.json({ message: "Member deleted" });
});

app.use((err,req,res,next)=>{
    let status = err.status || 500;
    if (["ValidationError", "CastError"].includes(err.name)) status = 400;
    if (err.code === 11000) status = 409;
    res.status(status).json({error: err.message });
});

async function start(){
    try{
        if (!process.env.MONGODB_URI){
            throw new Error("MONGODB_URI is missing. Check your .env file.");
        }
        await mongoose.connect(process.env.MONGODB_URI);
        await Book.init();
        await Member.init();
        console.log("MongoDB Atlas connected");
        app.listen(4000, ()=> console.log("Running on http://localhost:4000"));
    } catch (error){
        console.error("Startup failed:", error.message);
        process.exit(1);
    }
}

start();