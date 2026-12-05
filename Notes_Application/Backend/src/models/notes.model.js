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
        maxlength: [100, "Title should not be more than 100 characters"],
        trim: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    },
    isPinned: {
        type: Boolean,
        default: false
    }

}, { timestamps: true })

export const Notes = mongoose.model("Notes", notesSchema) 