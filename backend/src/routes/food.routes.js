import express from "express";
import multer from "multer";

import * as foodController from "../controllers/food.controller.js";
import * as authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

/* POST /api/food/ [protected - food partners only] */
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("mama"),
  foodController.createFood,
);

/* GET /api/food/ [protected - users & food partners] */
router.get("/", authMiddleware.authAnyMiddleware, foodController.getFoodItems);

router.post(
  "/like",
  authMiddleware.authAnyMiddleware,
  foodController.likeFood,
);

router.post(
  "/save",
  authMiddleware.authAnyMiddleware,
  foodController.saveFood,
);

router.get(
  "/save",
  authMiddleware.authAnyMiddleware,
  foodController.getSaveFood,
);

export default router;
