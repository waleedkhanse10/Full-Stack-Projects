import Navbar from './components/Navbar'
import AuthPage from './pages/AuthPage'
import { Routes, Route } from "react-router"
import HomePage from './pages/HomePage'

const App = () => {

    return (
        <div className='w-full min-h-screen'>
            <Navbar />

            <main className=''>
                <Routes >
                    <Route path='/' element={<HomePage pinnedNotesLength={10} notesLength={10} />} />
                    <Route path='/login' element={<AuthPage />} />
                </Routes>
            </main>

            <footer></footer>

        </div>
    )
}

export default App