import mongoose, { Schema } from "mongoose";

const notesSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true, 
        max: 100
    },
    content: {
        type: String,
        required: true,
    },
    isPinned: {
        type: Boolean,
        default: false
    }

}, { timestamps: true })

export const Notes = mongoose.model("Notes", notesSchema) 