const mongoose = require("mongoose");

async function connectToMongoDB(url){
    try{
        return await mongoose.connect(url);
    }catch(error){
        console.log("Failed to establish connection with the database: ", error);
    }
}

module.exports = {
    connectToMongoDB
}