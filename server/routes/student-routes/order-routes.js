const express = require("express");
const {
  createOrder,
  capturePaymentAndFinalizeOrder,
  getStudentPaymentsHistory,
} = require("../../controllers/student-controller/order-controller");

const router = express.Router();

router.post("/create", createOrder);
router.post("/capture", capturePaymentAndFinalizeOrder);
router.get("/payments-history/:studentId", getStudentPaymentsHistory);

module.exports = router;
