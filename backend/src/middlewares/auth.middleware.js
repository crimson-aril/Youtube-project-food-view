import foodPartnerModel from "../models/foodpartner.model.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

export async function authFoodPartnerMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const foodPartner = await foodPartnerModel.findById(decoded.id);

    if (!foodPartner) {
      return res.status(401).json({
        message: "Unauthorized: Food partner account not found",
      });
    }

    req.foodPartner = foodPartner;

    next();
  } catch (err) {
    console.error("Food partner auth error:", err.message);
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

export async function authUserMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized: User account not found",
      });
    }

    req.user = user;

    next();
  } catch (err) {
    console.error("User auth error:", err.message);
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

export async function authAnyMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id);
    if (user) {
      req.user = user;
      return next();
    }

    const foodPartner = await foodPartnerModel.findById(decoded.id);
    if (foodPartner) {
      req.foodPartner = foodPartner;
      return next();
    }

    return res.status(401).json({
      message: "Unauthorized: Account not found",
    });
  } catch (err) {
    console.error("Auth error:", err.message);
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}
