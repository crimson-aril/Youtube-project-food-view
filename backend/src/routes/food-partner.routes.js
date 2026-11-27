import express from "express";

import * as foodPartnerController from "../controllers/food-partner.controller.js";
import * as authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

/* GET /api/food-partner/:id */
router.get(
  "/:id",
  authMiddleware.authAnyMiddleware,
  foodPartnerController.getFoodPartnerById,
);

export default router;
