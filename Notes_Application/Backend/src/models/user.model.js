import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    }, 
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true, 
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    refrshToken: {
        type: String,
    }
}, { timestamps: true })

export const User = mongoose.model("User", userSchema)