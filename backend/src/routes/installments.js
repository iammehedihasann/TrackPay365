const express = require("express");
const router = express.Router();
const instCtrl = require("../controllers/installmentController");

router.post("/", instCtrl.createPlan);
router.get("/", instCtrl.listPlans);
router.post("/:id/pay", instCtrl.pay);

module.exports = router;
