import foodModel from "../models/food.model.js";
import * as storageService from "../services/storage.service.js";
import likeModel from "../models/likes.model.js";
import saveModel from "../models/save.model.js";
import { v4 as uuid } from "uuid";

export async function createFood(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Video file is required" });
    }

    const fileUploadResult = await storageService.uploadFile(
      req.file.buffer,
      uuid(),
    );

    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUploadResult.url,
      foodPartner: req.foodPartner._id,
    });

    res.status(201).json({
      message: "Food created successfully",
      food: foodItem,
    });
  } catch (err) {
    console.error("createFood error:", err);
    res.status(500).json({ message: "Failed to create food item" });
  }
}

export async function getFoodItems(req, res) {
  try {
    const foodItems = await foodModel.find({});
    res.status(200).json({
      message: "Food items fetched successfully",
      foodItems,
    });
  } catch (err) {
    console.error("getFoodItems error:", err);
    res.status(500).json({ message: "Failed to fetch food items" });
  }
}

export async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user || req.foodPartner;

    const isAlreadyLiked = await likeModel.findOne({
      user: user._id,
      food: foodId,
    });

    if (isAlreadyLiked) {
      await likeModel.deleteOne({
        user: user._id,
        food: foodId,
      });

      await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: -1 },
      });

      return res.status(200).json({
        message: "Food unliked successfully",
      });
    }

    const like = await likeModel.create({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { likeCount: 1 },
    });

    res.status(201).json({
      message: "Food liked successfully",
      like,
    });
  } catch (err) {
    console.error("likeFood error:", err);
    res.status(500).json({ message: "Failed to toggle like" });
  }
}

export async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user || req.foodPartner;

    const isAlreadySaved = await saveModel.findOne({
      user: user._id,
      food: foodId,
    });

    if (isAlreadySaved) {
      await saveModel.deleteOne({
        user: user._id,
        food: foodId,
      });

      await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: -1 },
      });

      return res.status(200).json({
        message: "Food unsaved successfully",
      });
    }

    const save = await saveModel.create({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { savesCount: 1 },
    });

    res.status(201).json({
      message: "Food saved successfully",
      save,
    });
  } catch (err) {
    console.error("saveFood error:", err);
    res.status(500).json({ message: "Failed to toggle save" });
  }
}

export async function getSaveFood(req, res) {
  try {
    const user = req.user || req.foodPartner;

    const savedFoods = await saveModel
      .find({ user: user._id })
      .populate("food");

    res.status(200).json({
      message: "Saved foods retrieved successfully",
      savedFoods: savedFoods || [],
    });
  } catch (err) {
    console.error("getSaveFood error:", err);
    res.status(500).json({ message: "Failed to retrieve saved foods" });
  }
}
