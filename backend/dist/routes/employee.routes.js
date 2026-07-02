"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const employee_controller_1 = require("../controllers/employee.controller");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.get('/me', employee_controller_1.getProfile);
exports.default = router;
