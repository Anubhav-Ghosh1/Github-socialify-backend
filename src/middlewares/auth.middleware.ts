import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";
import { IUser, User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import JWT from "jsonwebtoken";

interface DecodedToken {
  _id: string;
  [key: string]: any;
}

interface CustomRequest extends Request {
  user?: IUser | null;
}

export const verifyJWT = asyncHandler(
  async (req: CustomRequest, res: Response, next: NextFunction) => {
    try {
      const accessToken: string | undefined =
        req.cookies?.accessToken ||
        req.header("Authorization")?.replace("Bearer ", "");

      if (!accessToken) {
        throw new ApiError(401, "Unauthorized request");
      }

      const decodedToken = JWT.verify(
        accessToken,
        process.env.ACCESS_TOKEN_SECRET as JWT.Secret
      ) as DecodedToken;

      const user: IUser | null = await User.findById(decodedToken?._id).select(
        "-password -refreshToken"
      );
      if (!user) {
        throw new ApiError(401, "Invalid access token");
      }
      req.user = user;
      console.log(user);
      next();
    } catch (error: any) {
      throw new ApiError(401, error?.message || "Invalid token");
    }
  }
);
