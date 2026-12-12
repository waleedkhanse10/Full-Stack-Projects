import { User } from "../models/user.model.js"
import { ApiError } from "../utils/apiError.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const cookieOptions = {
    httpOnly: true,
    secure: true
}

const generateAccessAndRefreshToken = async (userId) => {
    const user = await User.findById(userId)

    if (!user) {
        throw new ApiError(404, "user not found")
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false })

    return { accessToken, refreshToken }
}

const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body

    if ([name, email, password].some((field) => !field || String(field.trim()) === '')) {
        throw new ApiError(400, "name, email and password are required")
    }

    const existingUser = await User.findOne({
        $or: [
            { name },
            { email }
        ]
    })

    if (existingUser) {
        throw new ApiError(409, "User with this name or email are already exists")
    }

    const user = await User.create({
        name,
        email,
        password
    })

    const createdUser = await User.findById(user._id).select("-password -refreshToken")

    return res.status(201).json({
        message: "User created Successfully",
        data: createdUser
    })
})

const loginUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name && !email) {
        throw new ApiError(400, "name or email is required")
    }

    if (!password) {
        throw new ApiError(400, "password are required")
    }

    const query = email ? { email } : { name };

    const user = await User.findOne(query)

    if (!user) {
        throw new ApiError(401, `invalid email or password`);
    }

    const isPasswordValid = await user.isPasswordValid(password);

    if (!isPasswordValid) {
        throw new ApiError(401, 'invalid email or password');
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    return res.status(200)
        .cookie('accessToken', accessToken, cookieOptions)
        .cookie('refreshToken', refreshToken, cookieOptions)
        .json({
            message: "User logged In Successfully",
            data: loggedInUser
        })
})

const logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1
            }
        },
        {
            returnDocument: "after"
        }
    )

    return res.status(200)
        .clearCookie('accessToken', cookieOptions)
        .clearCookie('refreshToken', cookieOptions)
        .json({
            message: "User loggedOut successfully",
            data: {
                name: req.user.name,
                email: req.user.email
            }
        })
})

const getLoggedInUser = asyncHandler(async (req, res) => {
    const user = req.user

    if (!user) {
        throw new ApiError(401, "you are not authorized")
    }

    return res.status(200).json({
        message: "LoggedIn user fetched successfully",
        data: {
            name: user.name,
            email: user.email
        }
    })
})

export {
    registerUser,
    loginUser,
    logoutUser,
    getLoggedInUser
}
