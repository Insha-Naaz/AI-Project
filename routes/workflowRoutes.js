const express = require('express');
const router = express.Router();
const { runWorkflow } = require('../controllers/workflowController');

router.post('/', runWorkflow);

module.exports = router;