import api from "./axios";

export const getNotes = async () => {
    return await api.get("/notes")
}

export const pinNote = async (id) => {
    return await api.patch(`/notes/${id}/pin`)
}

export const getProfile = async () => {
    return await api.get("/auth/me")
}
