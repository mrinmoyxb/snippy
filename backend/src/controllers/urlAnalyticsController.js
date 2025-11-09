const {URLModel} = require("../models/urlModel");

async function handleOverallMetrics(req, res){
    try{
        console.log("hello");
        var totalURLs = await URLModel.estimatedDocumentCount();
        
        const pipeline = [
            {
                $project: {
                    visitCount: {$size: "$visitHistory"}
                }
            },
            {
                $group: {
                    _id: null,
                    totalVisits: {$sum: "$visitCount"}
                }
            }
        ]
        var totalClicks = await URLModel.aggregate(pipeline);

        return res.status(200)
        .json({
            totalurls: totalURLs, 
            totalclicks: totalClicks[0].totalVisits
        });


    }catch(error){
        console.log("Unable to generate overall analytics: ", error);
        return res.status(500).json({error:"internal server error"});
    }
}

module.exports = {
    handleOverallMetrics
}