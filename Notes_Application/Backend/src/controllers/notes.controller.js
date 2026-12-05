import mongoose from "mongoose";
import { Notes } from "../models/notes.model.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const createNotes = asyncHandler(async (req, res) => {
    const { title, content, isPinned } = req.body;

    if (!title?.trim() || !content?.trim()) {
        throw new ApiError(400, "title and content both are required")
    }

    const note = await Notes.create({
        user: req.user._id,
        title,
        content,
        isPinned
    })

    return res.status(200).json({
        message: "Notes created successfully",
        data: note
    })
})

const getNotes = asyncHandler(async (req, res) => {
    const { search } = req.query;

    const filter = {
        user: req.user._id
    };

    if (search) {
        const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        filter.$or = [
            { title: { $regex: safeSearch, $options: "i" } },
            { content: { $regex: safeSearch, $options: "i" } }
        ]
    }

    const notes = await Notes.find(filter)
        .sort({ isPinned: -1, createdAt: -1 })

    return res.status(200).json({
        message: "Notes fetched successfully",
        data: notes
    })
})

const getNoteById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid Note Id")
    }

    const note = await Notes.findOne({
        _id: id,
        user: req.user._id
    })

    if (!note) {
        throw new ApiError(404, "Note not found")
    }

    return res.status(200).json({
        message: "Note fetched successfully",
        data: note
    })
})

const updateNote = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid Note Id")
    }

    const note = await Notes.findOne({
        _id: id,
        user: req.user._id
    })

    if (!note) {
        throw new ApiError(404, "Note not found")
    }

    const { title, content } = req.body;

    if (title !== undefined) {
        if (!title?.trim()) {
            throw new ApiError(400, "Title cannot be empty");
        }
        note.title = title;
    }
    if (content !== undefined) {
        if (!content?.trim()) {
            throw new ApiError(400, "Content cannot be empty");
        }
        note.content = content;
    }

    await note.save();

    return res.status(200).json({
        message: "Note updated successfully",
        data: note
    })
})

const togglePinNote = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid Note Id")
    }

    const note = await Notes.findOne({
        _id: id,
        user: req.user._id
    })

    if (!note) {
        throw new ApiError(404, "Note not found")
    }

    note.isPinned = !note.isPinned;

    await note.save();

    return res.status(200).json({
        message: note.isPinned ? "Note pinned successfully" : "Note unpinned successfully",
        data: note
    })
})

const deleteNote = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(400, "Invalid Note Id")
    }

    const note = await Notes.findOne({
        _id: id,
        user: req.user._id
    })

    if (!note) {
        throw new ApiError(404, "Note not found")
    }

    await note.deleteOne();

    return res.status(200).json({
        message: "Note deleted successfully"
    })
})

export {
    createNotes,
    getNotes,
    getNoteById,
    updateNote,
    togglePinNote,
    deleteNote
}