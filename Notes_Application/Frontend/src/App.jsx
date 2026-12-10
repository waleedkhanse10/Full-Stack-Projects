import Navbar from './components/Navbar'
import NoteCard from './components/NoteCard'
import HomePage from './pages/HomePage'
import api from './api/axios'
import { useEffect } from 'react'
import { loginUser } from './api/auth.api'
import AuthPage from './pages/AuthPage'

const App = () => {
    // useEffect(() => {
    //     loginUser({
    //         email: "waleed@email.com",
    //         password: "waleed"
    //     })
    //         .then((res) => console.log("ok", res.data))
    //         .catch((err) => console.log('status', err.response?.status))
    // }, [])

    // useEffect(() => {
    //     api.get("/notes")
    //         .then((res) => console.log("ok", res.data))
    //         .catch((err) => console.log('status: ', err.response?.status))
    // }, [])

    return (
        <div className='w-full min-h-screen'>
            <Navbar />

            <main>
                {/* <HomePage /> */}
                <AuthPage />
            </main>

            <footer></footer>

        </div>
    )
}

export default App