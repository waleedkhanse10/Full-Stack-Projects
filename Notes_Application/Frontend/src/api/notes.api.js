import api from "./axios";

export const getNotes = async () => {
    return await api.get("/notes")
}