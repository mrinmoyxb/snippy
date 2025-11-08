const {URLModel} = require("../models/urlModel");
const shortid = require("shortid");
const {URL} = require("url");

async function handleGenerateNewShortUrl(req, res){

    try{
        //* Check1: input is valid or NULL request
        if(!req.body || !req.body.url){
            return res.status(400).json({error:"invalid request"});
        }

        //* Check2: check valid URL and auto add protocol 
        let reqURL = req.body.url.trim();
        if(!/^https?:\/\//i.test(reqURL)){
            reqURL = "https://" + reqURL;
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

async function handleRedirectShortURL(req, res){
    try{
        const shortURL = req.params.shorturl;
        const result = await URLModel.findOneAndUpdate({shortURL},
            {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        })
        res.status(200).redirect(result.originalURL);
    }catch(error){
        console.log("Not available: ", error);
        return res.status(500).json({error:"internal server error"});
    }
}

async function handleTotalClicks(req, res){
    try{
        const shortURL = req.params.shorturl;
        const pipeline = [
            {
                $match: {shortURL: `${shortURL}`}
            },
            {
                $project: {
                    totalClicks: {$size: "$visitHistory"},
                    _id: 0
                }
            }
        ];
        const totalClicks = await URLModel.aggregate(pipeline);
        res.status(200).json({totalClicks:totalClicks[0].totalClicks})
    }catch(error){
        console.log("Can't calculate total clicks: ", error);
        res.status(500).json({error:"internal server error"});
    }
    
}

async function handleCustomShortURL(req, res){
    try{

        //* Check1: input request is valid or not
        console.log("check1")
        if(!req.body || !req.body.url || !req.body.customurl){
            return res.status(400).json({error:"invalid request"});
        }

        //* Check2: Check valid url and add protocol
        console.log("check2")
        let originalURL = req.body.url.trim();
        let customURL = req.body.customurl.trim();
        if(!/^https?:\/\//i.test(originalURL)){
            originalURL = "https://"+originalURL;
        }

        //* Check3: is input a valid url
        console.log("check3")
        try{
            new URL(originalURL);
        }catch(error){
            return res.status(400).json({error:"invalid url"});
        }

        //* Check4: is custom url already present in db
        console.log("check4: ", customURL)
        try{
            const checkCustomURL = await URLModel.exists({shortURL: customURL});
            if(checkCustomURL){
                return res.status(400).json({error:"custom url already taken"});
            }
        }catch(error){
            console.log("Can't verify the custom url: ", error);
            return res.status(500).json({error: "can't verify the custom url"});
        }

        //* Check4: adding custom url to the db
        console.log("check5")
        try{
            await URLModel.create({
                shortURL: customURL,
                originalURL: originalURL,
                visitHistory: []
            })
            const shortURL = `${req.protocol}://${req.get("host")}/${customURL}`;
            return res.status(201).json({shortURL:shortURL})
        }catch(error){
            return res.status(400).json({error:"database error"});
        }
    }catch(error){
        console.log("Error creating custom URL: ", error);
        res.status(500).json({error:"internal server error"});
    }
}

async function handleExpirationURL(req, res){
    try{

        //* Check1: input is valid or null
        if(!req.body || !req.body.shorturl || !req.body.expiry){
            return res.status(400).json({error:"invalid request"});
        }

        //* Check2: is shorturl present
        try{
            var record = await URLModel.findOne({shortURL: req.body.shorturl});
            if(!record){
                return res.status(404).json({error:"short url not found"});
            }
        }catch(error){
            console.log("error fetching shorturl: ", error);
            return res.status(500).json({error:"internal server error"});
        }

        //* Check3: convert expiry date
        let expiryDate = req.body.expiry;
        let expiresAt = null;
        if(expiryDate!=="never"){
            const durations = {
                "1min": 60000,
                "1hr": 3600000,
                "12hr": 12 * 3600000,
                "24hr": 24 * 3600000,
                "7days": 7 * 24 * 3600000,
            };
            expiresAt = new Date(Date.now() + (durations[expiryDate] || 0));
        }

        try{
            record.expiresAt = expiresAt;
            await record.save();
            return res.status(200).json({msg:"success"});
        }catch(error){
            console.log("Can't update expiry date: ", error);
            res.status(500).json({error:"database error"});
        }

    }catch(error){
        console.log("Error creating expiration: ", error);
        res.status(500).json({error:"internal server error"});
    }
}

module.exports = {
    handleGenerateNewShortUrl,
    handleRedirectShortURL,
    handleTotalClicks,
    handleCustomShortURL,
    handleExpirationURL
}