const mongoose = require("mongoose");

const URLSchema = new mongoose.Schema({
    shortURL: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    originalURL: {
        type: String,
        required: true
    },
    visitHistory:[{timestamp:{
        type: Date
    }}]
}, {timestamps: true});

const URLModel = mongoose.model("urls", URLSchema);

module.exports = {
    URLModel
}