const {userModel} = require("../models/userModel");
const validator = require("validator");

async function handleSignUp(req, res){
    try{
        const body = req.body;
        if(!body || !body.name || !body.email || !body.password){
            return res.status(400).json({error: "all fields are mandatory"});
        }

        if(!validator.isEmail(body.email)){
            return res.status(400).json({error: "this email is not valid"});
        }
        const existingUser = await userModel.findOne({email: body.email});
        if(existingUser){
            return res.status(400).json({error: "this email is already registered"});
        }

        if(body.password.length < 8){
            return res.status(400).json({error: "length of password is less than 8"});
        }
        const hashPassword = await bcrypt.hash(body.password, 10);

        const newUser = await userModel.create({
            name: body.name.toLowerCase(),
            email: body.email.toLowerCase(),
            password: hashPassword
        })

        return res.status(200).json({msg: "registered successfully"});

    }catch{

    }
}