const express = require('express');
const router = express.Router();
const travelPlanController = require('../controllers/travelPlanController');

router.post('/generate', travelPlanController.generatePlan);
router.post('/plan', travelPlanController.generatePlan);
router.post('/minimum-fare', travelPlanController.generatePlan);
router.get('/:planId', travelPlanController.getPlan);
router.post('/:planId/optimize', travelPlanController.optimizePlan);

module.exports = router;
