const {URLModel} = require("../models/urlModel");
const shortid = require("shortid");
const {URL} = require("url");

async function handleGenerateNewShortUrl(req, res){

    try{
        //* Check1: input is valid or NULL request
        if(!req.body || !req.body.url){
            return res.status(400).json({error:"invalid request"});
        }

        let reqURL = req.body.url.trim();

        //* Check2: check valid URL and auto add protocol 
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
        return res.status(500).json({error:"short url doesn't exist"});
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
        res.status(500).json({error:"can't generate total clicks"});
    }
    
}


module.exports = {
    handleGenerateNewShortUrl,
    handleRedirectShortURL,
    handleTotalClicks
}