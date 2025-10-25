import { User, IUser } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Request, Response } from "express";
import { ApiError } from "../utils/ApiError.js";
import mongoose from "mongoose";
import { randomUUID } from "crypto";

interface UserRequest extends Request {
  _id: mongoose.Types.ObjectId;
  email: string;
  password: string;
  user?: any;
}

const generateAccessAndRefreshTokens = async (userId: string) => {
  try {
    const user = await User.findById(userId);
    if (
      user == null ||
      user.generateAccessToken == null ||
      user.generateRefreshToken == null
    ) {
      throw new ApiError(404, "User not found");
    }
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while generating referesh and access token"
    );
  }
};

const getUserInformation = asyncHandler(
  async (req: UserRequest, res: Response) => {
    try {
      const userId = req.user._id;
      if (!userId) {
        return res.status(401).json(new ApiResponse(401, null, "Unauthorized"));
      }

      const userDetails = await User.findById(userId).select(
        "-password -refreshToken"
      );
      if (!userDetails) {
        return res
          .status(404)
          .json(new ApiResponse(404, null, "User not found"));
      }

      return res
        .status(200)
        .json(
          new ApiResponse(200, userDetails, "User details fetched successfully")
        );
    } catch (e) {
      if (e instanceof Error) {
        return res.status(500).json(new ApiResponse(500, null, e.message));
      }
    }
  }
);

const signup = asyncHandler(async (req: UserRequest, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.create({
      email,
      password,
    });
    console.log(user);
    if (!user) {
      throw new ApiError(400, "User not created");
    }
    return res.status(201).json(new ApiResponse(201, user, "User created"));
  } catch (e) {
    if (e instanceof ApiError) {
      return res
        .status(e.statusCode)
        .json(new ApiResponse(e.statusCode, null, e.message));
    }
  }
});

const login = asyncHandler(async (req: UserRequest, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.isPasswordCorrect) {
      throw new ApiError(404, "User not found");
    }
    const checkPassword = await user.isPasswordCorrect(password);
    if (!checkPassword) {
      throw new ApiError(400, "Invalid credentials");
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id.toString()
    );
    const loggedInUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );

    const options = {
      httpOnly: true,
      secure: true,
      expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    };

    res.cookie("accessToken", accessToken, options);
    res.cookie("refreshToken", refreshToken, options);

    return res
      .cookie("token", accessToken, options)
      .status(200)
      .json(new ApiResponse(200, loggedInUser, "User logged in"));
  } catch (e) {
    if (e instanceof ApiError) {
      return res
        .status(e.statusCode)
        .json(new ApiResponse(e.statusCode, null, e.message));
    }
  }
});

const logoutUser = asyncHandler(
  async (req: UserRequest, res: Response) => {
    try {
      const id = req.user._id;
      const user = await User.findByIdAndUpdate(
        id,
        {
          $unset: { refreshToken: 1 },
        },
        {
          new: true,
        }
      );

      const options = {
        httpOnly: true,
        secure: true,
        maxAge: 24 * 60 * 60 * 1000,
      };

      res.clearCookie("accessToken", options);
      res.clearCookie("refreshToken", options);

      return res.status(200).json(new ApiResponse(200, {}, "User logged out"));
    } catch (e) {
      if (e instanceof ApiError) {
        return res
          .status(e.statusCode)
          .json(new ApiResponse(e.statusCode, null, e.message));
      }
    }
  }
);

export {
  signup,
  login,
  getUserInformation,
  generateAccessAndRefreshTokens,
  logoutUser,
};
