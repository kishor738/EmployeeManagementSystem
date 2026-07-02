"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const role_middleware_1 = __importDefault(require("../middleware/role.middleware"));
const manager_controller_1 = require("../controllers/manager.controller");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default, (0, role_middleware_1.default)('manager'));
router.get('/pending', manager_controller_1.getPendingLeaves);
router.put('/approve/:id', manager_controller_1.approveLeave);
router.put('/reject/:id', manager_controller_1.rejectLeave);
router.get('/employees', manager_controller_1.getEmployees);
router.get('/history/:id', manager_controller_1.getEmployeeHistory);
exports.default = router;
