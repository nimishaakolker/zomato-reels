const mongoose = require('mongoose');

const foodPartnerSchema = new mongoose.Schema ({
    restaurantName : {
        type : String,
        required : true
    },
    ownerName : {
        type : String,
        required : true
    },
    phoneNumber : {
        type : String,
        required : true,
    },
    fullName : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password :{
        type: String,
        required : true,
    }
});

const foodPartnerModel = mongoose.model("foodpartner", foodPartnerSchema);

module.exports = foodPartnerModel;