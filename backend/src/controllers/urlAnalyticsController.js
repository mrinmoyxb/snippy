const {URLModel} = require("../models/urlModel");

async function handleOverallMetrics(req, res){
    try{

        //* total short URLs
        var totalURLs = await URLModel.estimatedDocumentCount();
        
        //* total clicks
        const pipeline1 = [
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
        var totalClicks = await URLModel.aggregate(pipeline1);

        //* average clicks

        //* popular URL
        const pipeline2 = [
            {$addFields: 
                {arrayLength: 
                    {$size: "$visitHistory"}
                }
            },
            {
                $sort: {
                    arrayLength: -1
                }
            },
            {
                $limit: 1
            },
            {
                $project: {
                    arrayLength: 1,
                    _id: 0
                }
            }
        ]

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