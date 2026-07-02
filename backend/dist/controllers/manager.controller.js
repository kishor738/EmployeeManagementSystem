"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmployeeHistory = exports.getEmployees = exports.rejectLeave = exports.approveLeave = exports.getPendingLeaves = void 0;
const Leave_1 = __importDefault(require("../models/Leave"));
const User_1 = __importDefault(require("../models/User"));
const getPendingLeaves = async (req, res) => {
    const leaves = await Leave_1.default.find({ status: 'pending' }).populate('employeeId', 'name email department');
    res.json(leaves);
};
exports.getPendingLeaves = getPendingLeaves;
const approveLeave = async (req, res) => {
    const { id } = req.params;
    const { managerComments } = req.body;
    const leave = await Leave_1.default.findById(id);
    if (!leave) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    leave.status = 'approved';
    leave.managerComments = managerComments || leave.managerComments;
    await leave.save();
    res.json(leave);
};
exports.approveLeave = approveLeave;
const rejectLeave = async (req, res) => {
    const { id } = req.params;
    const { managerComments } = req.body;
    if (!managerComments) {
        return res.status(400).json({ message: 'Manager comment is required for rejection' });
    }
    const leave = await Leave_1.default.findById(id);
    if (!leave) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    leave.status = 'rejected';
    leave.managerComments = managerComments;
    await leave.save();
    res.json(leave);
};
exports.rejectLeave = rejectLeave;
const getEmployees = async (req, res) => {
    const employees = await User_1.default.find({ role: 'employee' }).select('-password');
    res.json(employees);
};
exports.getEmployees = getEmployees;
const getEmployeeHistory = async (req, res) => {
    const { id } = req.params;
    const leaves = await Leave_1.default.find({ employeeId: id }).sort({ createdAt: -1 });
    res.json(leaves);
};
exports.getEmployeeHistory = getEmployeeHistory;
