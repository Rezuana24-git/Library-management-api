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
const membersSchema = new mongoose.Schema({
    name:{ type: String, required: true, trim: true },
    email:{ type: String, required: true, unique: true, trim: true, lowercase: true},
    phone:{type: String, required:true,}
})

const Book = mongoose.model('Book',booksSchema);
const Member = mongoose.model('Member', membersSchema);