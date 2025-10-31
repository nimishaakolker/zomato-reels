const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

async function registerUser(req, res) {
    const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "user already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    }
    )

    const token = jwt.sign({
        _id: user._id,
    }, process.env.JWT_SECRET,);

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered Successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName

        }
    })

}

async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid email or password"
        })
    }

    const token = jwt.sign({
        id : user._id
    },process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message : "User logged in successfullyy",
        user: {
            _id : user._id,
            email : user.email,
            fullName : user.fullName
        }
    })
}

async function logOutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}

async function registerFoodPartner(req, res) {
    const { fullName, email, password, restaurantName, ownerName, phoneNumber } = req.body;

    const isAccountExists = await foodPartnerModel.findOne({
        email
    })

    if(isAccountExists){
        return res.status(400).json({
            message : "Food Partner account already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
        fullName,
        email,
        password : hashedPassword,
        phoneNumber,
        ownerName,
        restaurantName
        
    });

    const token = jwt.sign({
        _id : foodPartner._id
    },process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
        message : "Food partner registered successfully!",
        foodPartner :{
            _id : foodPartner._id,
            fullName : foodPartner.fullName,
            email : foodPartner.email,
            phoneNumber : foodPartner.phoneNumber,
            ownerName : foodPartner.ownerName,
            restaurantName : foodPartner.restaurantName
        }
    })

    
}

async function loginFoodPartner(req, res ){
    const { email, password} = req.body;

    const foodPartner = await foodPartnerModel.findOne({
        email
    })

    if(!foodPartner){
        return res.status(400).json({
            message : "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid email or password"
        })
    }

    const token = jwt.sign({
        _id : foodPartner._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message : "Food Partner logged in successfully",
        foodPartner : {
            fullName : foodPartner.fullName,
            email : foodPartner.email,
            _id : foodPartner._id
        }
    })

}

async function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message : "User logged out successfully"
    })
    
}

module.exports = {
    registerUser,
    loginUser,
    logOutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}