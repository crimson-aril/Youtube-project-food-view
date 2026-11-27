import userModel from "../models/user.model.js";
import foodPartnerModel from "../models/foodpartner.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const authCookieOptions = {
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
};

export async function registerUser(req, res) {
  try {
    const { fullName, password } = req.body;
    const email = req.body.email?.trim().toLowerCase();

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const isUserAlreadyExists = await userModel.findOne({ email });

    if (isUserAlreadyExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      fullName,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token, authCookieOptions);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (err) {
    console.error("registerUser error:", err);
    res.status(500).json({ message: "Server error during registration" });
  }
}

export async function loginUser(req, res) {
  try {
    const { password } = req.body;
    const email = req.body.email?.trim().toLowerCase();

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token, authCookieOptions);

    res.status(200).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (err) {
    console.error("loginUser error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
}

export async function getSession(req, res) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(200).json({ authenticated: false });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(200).json({ authenticated: false });
  }

  try {
    const user = await userModel.findById(decoded.id).select("_id");
    if (user) {
      return res.status(200).json({ authenticated: true });
    }

    const foodPartner = await foodPartnerModel
      .findById(decoded.id)
      .select("_id");

    return res.status(200).json({ authenticated: Boolean(foodPartner) });
  } catch (err) {
    console.error("getSession error:", err);
    return res.status(500).json({ message: "Failed to check session" });
  }
}

export function logoutUser(req, res) {
  res.clearCookie("token", authCookieOptions);
  res.status(200).json({
    message: "User logged out successfully",
  });
}

export async function registerFoodPartner(req, res) {
  try {
    const { name, password, phone, address, contactName } = req.body;
    const email = req.body.email?.trim().toLowerCase();

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    const isAccountAlreadyExists = await foodPartnerModel.findOne({ email });

    if (isAccountAlreadyExists) {
      return res.status(400).json({
        message: "Food partner account already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      contactName,
    });

    const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);

    res.cookie("token", token, authCookieOptions);

    res.status(201).json({
      message: "Food partner registered successfully",
      foodPartner: {
        _id: foodPartner._id,
        email: foodPartner.email,
        name: foodPartner.name,
        address: foodPartner.address,
        contactName: foodPartner.contactName,
        phone: foodPartner.phone,
      },
    });
  } catch (err) {
    console.error("registerFoodPartner error:", err);
    res
      .status(500)
      .json({ message: "Server error during partner registration" });
  }
}

export async function loginFoodPartner(req, res) {
  try {
    const { password } = req.body;
    const email = req.body.email?.trim().toLowerCase();

    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      foodPartner.password,
    );

    if (!isPasswordValid) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);

    res.cookie("token", token, authCookieOptions);

    res.status(200).json({
      message: "Food partner logged in successfully",
      foodPartner: {
        _id: foodPartner._id,
        email: foodPartner.email,
        name: foodPartner.name,
      },
    });
  } catch (err) {
    console.error("loginFoodPartner error:", err);
    res.status(500).json({ message: "Server error during partner login" });
  }
}

export function logoutFoodPartner(_req, res) {
  res.clearCookie("token", authCookieOptions);
  res.status(200).json({
    message: "Food partner logged out successfully",
  });
}
