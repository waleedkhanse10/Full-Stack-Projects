import { User, ChevronDown, Search, LogOutIcon, Plus, NotebookPen } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getProfile } from '../api/notes.api'
import { logOutUser } from '../api/auth.api'
import { useLocation, useNavigate } from 'react-router'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [profile, setProfile] = useState(null)
    const location = useLocation()

    const navigate = useNavigate()

    const reverseisOpen = () => {
        setIsOpen(!isOpen)
    }

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await getProfile();
                setProfile(res.data.data)

            } catch (error) {
                setProfile(null)
                console.log(error.response?.data?.message)
            }
        }

        fetchProfile()
    }, [location.pathname])

    const loggedOut = async () => {
        try {
            const res = await logOutUser()
            navigate("/login")

        } catch (error) {
            console.log(error.response?.data?.message)
        }
    }

    return (
        <header className='sticky top-0 z-50 w-full border-b border-gray-300 bg-white'>

            <div className="max-w-300 mx-auto px-4 w-full py-4 flex items-center justify-between gap-6">

                <div className='flex gap-2 items-center'>
                    <NotebookPen />
                    <h1 className="font-semibold text-2xl">NoteNest</h1>
                </div>


                <div className="flex items-center gap-3 flex-1 max-w-md rounded-lg border border-gray-200 bg-[#F1F5F9] py-2 px-3 ">
                    <div><Search size={16} /></div>
                    <input
                        className='flex-1 bg-transparent outline-none text-sm'
                        type="text"
                        placeholder="Search Notes"
                    />
                </div>

                <div className="flex gap-5">
                    <button
                        className='bg-[#4F46E5] text-white rounded-lg cursor-pointer hover:bg-[#4338CA] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium shadow-sm'
                    > <Plus size={16} /> New Note</button>

                    <div className="relative">
                        <button
                            type='button'
                            onClick={reverseisOpen}
                            className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border border-gray-200 bg-white hover:bg-slate-100 cursor-pointer"
                        >
                            <span className='rounded-full bg-gray-100 h-8 w-8 flex items-center justify-center'>{
                                profile?.name
                                    .split(" ")
                                    .map((word) => word[0])
                                    .join("")
                                    .toUpperCase()
                            }</span>
                            <span className="flex items-center gap-1">
                                <span>{profile?.name}</span>
                            </span>
                            <ChevronDown size={16} />
                        </button>

                        {isOpen && (
                            <div className='absolute right-0 top-full mt-2 w-auto bg-white rounded-lg border border-gray-200 shadow-lg py-1 z-30'>
                                <div className='px-4 py-2 border-b border-gray-200 text-sm'>
                                    <p>{profile?.name}</p>
                                    <p className='text-gray-500'>{profile?.email}</p>
                                </div>
                                <button
                                    onClick={() => loggedOut()}
                                    type='button'
                                    className='w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-100 cursor-pointer text-gray-700'
                                >
                                    <LogOutIcon size={16} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </header>
    )
}

export default Navbar