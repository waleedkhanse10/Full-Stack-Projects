import { Router } from "express"
import { createNotes, getNotes, getNoteById, updateNote, togglePinNote, deleteNote } from "../controllers/notes.controller.js"
import { verifyJwt } from "../middlewares/user.middleware.js"

const router = Router()

router.post('/notes', verifyJwt, createNotes)
router.get('/notes', verifyJwt, getNotes)
router.get('/notes/:id', verifyJwt, getNoteById)
router.patch('/notes/:id', verifyJwt, updateNote)
router.patch('/notes/:id/pin', verifyJwt, togglePinNote)
router.delete('/notes/:id', verifyJwt, deleteNote)

export default router