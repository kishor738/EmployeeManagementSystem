"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const leave_controller_1 = require("../controllers/leave.controller");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post('/', leave_controller_1.createLeave);
router.get('/', leave_controller_1.getLeaves);
router.get('/:id', leave_controller_1.getLeaveById);
router.put('/:id', leave_controller_1.updateLeave);
router.delete('/:id', leave_controller_1.deleteLeave);
exports.default = router;
