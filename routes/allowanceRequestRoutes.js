import express from "express";
import {
  createRequest,
  getRequests,
  updateRequestStatus,
  deleteRequest
} from "../controllers/allowanceRequestController.js";

const router = express.Router();

router.post("/", createRequest);

router.get("/", getRequests);


router.put("/:requestId/status", updateRequestStatus);


router.delete("/:requestId", deleteRequest);

export default router;
