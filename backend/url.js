const mongoose =require ("mongoose");

const urlSchema = new mongoose.Schema({
    shortId:{type:String,
            required:true,
            unique:true},
    redirectURL:{type:String,
                required:true
            },
    clicks:{type:Number,
        default:0,
    }
},{timestamps:true});

module.exports = mongoose.model("url",urlSchema);