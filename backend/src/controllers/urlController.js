const {URLModel} = require("../models/urlModel");
const shortid = require("shortid");
const {URL} = require("url");

async function handleGenerateNewShortUrl(req, res){

    try{
        //* Check1: input is valid or NULL request
        if(!req.body || !req.body.url){
            return res.status(400).json({error:"invalid response"});
        }

        const reqURL = req.body;

        //* Check2: auto add protocol 
        if(/^https?:\/\//i.test(reqURL.url)){
            reqURL = "https://" + reqURL.url;
        }
        
        //* Check3: is input a valid URL
        try{
            new URL(reqURL);
        }catch{
            return res.status(400).json({error:"invalid url"});
        }

        //* Check4: generating short url 
        try{
            const shortID = shortid.generate();
            await URLModel.create({
                shortURL: shortID,
                originalURL: reqURL,
                visitHistory: []
            })
            const shortURL = `${req.protocol}://${req.get("host")}/${shortID}`;
            return res.status(201).json({shortURL:shortURL});
        }catch{
            return res.status(400).json({error:"database error"});
        }

    }catch(error){
        console.log("Error creating short url: ", error);
        return res.status(500).json({error:"internal server error"});
    }
}

module.exports = {
    handleGenerateNewShortUrl
}