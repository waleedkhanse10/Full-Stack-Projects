import { Eye, EyeOff, NotebookTabsIcon } from 'lucide-react'
import { useState } from 'react'
import { loginUser, registerUser } from '../api/auth.api'
import { useNavigate } from 'react-router'

const AuthPage = () => {
    const naviagate = useNavigate()

    const [isLogin, setIsLogin] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")
    const [successMessage, setSuccessMessage] = useState("")
    const [showPassword, setShowPassword] = useState(false)


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrorMessage("")
        setSuccessMessage("")

        try {
            const res = isLogin ? await loginUser(formData) : await registerUser(formData)
            setSuccessMessage(res.data?.message)

            if (isLogin) {
                naviagate("/")
            }
            
            console.log(res.data)

        } catch (error) {
            setErrorMessage(error.response?.data?.message)
        }
    }

    const handleClose = () => {
        setShowPassword(!showPassword)
    }

    return (
        <div className="flex items-center justify-center my-10">
            <div className='w-full max-w-sm min-h-130 flex flex-col items-center gap-4 p-8 bg-white border border-gray-300 shadow rounded-lg'>
                <div className='flex flex-col items-center gap-1'>
                    <NotebookTabsIcon size={50} />
                    <h1 className='text-2xl font-semibold'>NoteNest</h1>
                    <p className='tracking-wide text-sm text-gray-800'>{isLogin ? "Welcome back. Sign in to access your notes" : "Sign up for Creating Notes"}</p>
                </div>

                <div className='flex bg-[#F1F5F9] w-full p-1 border border-gray-300 rounded-lg text-lg'>
                    <button
                        className={`${isLogin ? 'bg-white shadow-sm' : ''} flex-1 rounded-sm `}
                        onClick={() => setIsLogin(true)}
                    >Log in</button>

                    <button
                        className={`${!isLogin ? 'bg-white  shadow-sm' : ''} flex-1 rounded-sm transition-shadow duration-200 ease-in`}
                        onClick={() => setIsLogin(false)}
                    >Register</button>
                </div>

                <form
                    className='w-full flex flex-col gap-3'
                    onSubmit={handleSubmit}
                >
                    {
                        !isLogin && (
                            <div>
                                <label htmlFor="name">Name</label> <br />
                                <input
                                    className='py-2 px-4 outline-none w-full border border-gray-300 rounded-lg text-[14px]'
                                    type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Enter name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        )
                    }

                    <div>
                        <label htmlFor="email">Enter Email</label>
                        <input
                            className='py-2 px-4 outline-none w-full border border-gray-300 rounded-lg text-[14px]'
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Password</label>
                        <div className='flex justify-between border border-gray-300 rounded-lg items-center px-4'>
                            <input
                                className='py-2 outline-none w-full text-[14px]'
                                type={showPassword ? "text" : "password"}
                                name="password"
                                id="password" placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                            />

                            <button
                                type="button"
                                onClick={handleClose}
                                className="w-7 h-7 flex items-center justify-center rounded-md cursor-pointer text-gray-500  hover:bg-slate-100 hover:text-black"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                        className='w-full bg-[#4338CA] text-white py-2 rounded-lg outline-none cursor-pointer hover:bg-[#352aae] transition-colors duration-100 ease-in'
                        type='submit'
                    >
                        {isLogin ? "Login" : "Register"}
                    </button>

                    {
                        errorMessage && <p className='text-red-600 text-center'>{errorMessage}</p>
                    }

                    {
                        successMessage && <p className='text-center text-green-700'>{successMessage}</p>
                    }
                </form>
            </div>
        </div>
    )
}

export default AuthPage