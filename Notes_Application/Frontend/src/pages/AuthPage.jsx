import { Eye, NotebookTabsIcon } from 'lucide-react'
import { useState } from 'react'
import { loginUser, registerUser } from '../api/auth.api'

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")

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

        try {
            const res = isLogin ? await loginUser(formData) : await registerUser(formData)

            console.log(res.data)
        } catch (error) {
            setErrorMessage(error.response?.data?.message)
        }
    }
    return (
        <div className="max-w-300 mx-auto p-4">
            <div>
                <div>
                    <NotebookTabsIcon />
                    <h1>NoteNest</h1>
                    <p>{isLogin ? "Welcome back. Sign in to access your notes" : "Sign up for Creating Notes"}</p>
                </div>

                <div>
                    <button
                        className=''
                        onClick={() => setIsLogin(true)}
                    >Log in</button>

                    <button
                        className=''
                        onClick={() => setIsLogin(false)}
                    >Register</button>
                </div>

                <form onSubmit={handleSubmit}>
                    {
                        !isLogin && (
                            <div>
                                <label htmlFor="name">Name</label>
                                <input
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
                        <div>
                            <input
                                type="password"
                                name="password"
                                id="password" placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <Eye />
                        </div>
                    </div>

                    <button type='submit'>{isLogin ? "Login" : "Register"}</button>

                    {
                        errorMessage && <p className='text-red-600'>{errorMessage}</p>
                    }
                </form>
            </div>
        </div>
    )
}

export default AuthPage