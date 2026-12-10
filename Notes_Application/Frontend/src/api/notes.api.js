import axios from "axios"

const apiUrl = 'http://localhost:8000/api/v1/notes';

const fetchNotes = async () => {
    try {
        const response = await axios.get(apiUrl);
        console.log(response.data)

        return response.data
    } catch (error) {
        console.log('error', error);
    }
}

fetchNotes()