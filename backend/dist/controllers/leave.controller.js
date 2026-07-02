"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLeave = exports.updateLeave = exports.getLeaveById = exports.getLeaves = exports.createLeave = void 0;
const Leave_1 = __importDefault(require("../models/Leave"));
const createLeave = async (req, res) => {
    const user = req.user;
    const { leaveType, startDate, endDate, reason } = req.body;
    if (!leaveType || !startDate || !endDate || !reason) {
        return res.status(400).json({ message: 'All leave fields are required' });
    }
    if (new Date(endDate) < new Date(startDate)) {
        return res.status(400).json({ message: 'End date must be on or after start date' });
    }
    const leave = await Leave_1.default.create({
        employeeId: user._id,
        leaveType,
        startDate,
        endDate,
        reason,
        status: 'pending',
    });
    res.status(201).json(leave);
};
exports.createLeave = createLeave;
const getLeaves = async (req, res) => {
    const user = req.user;
    const leaves = await Leave_1.default.find({ employeeId: user._id }).sort({ createdAt: -1 });
    res.json(leaves);
};
exports.getLeaves = getLeaves;
const getLeaveById = async (req, res) => {
    const user = req.user;
    const { id } = req.params;
    const leave = await Leave_1.default.findById(id).populate('employeeId', 'name email department');
    if (!leave) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    if (user.role === 'employee' && leave.employeeId.toString() !== user._id.toString()) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    res.json(leave);
};
exports.getLeaveById = getLeaveById;
const updateLeave = async (req, res) => {
    const user = req.user;
    const { id } = req.params;
    const { leaveType, startDate, endDate, reason } = req.body;
    const leave = await Leave_1.default.findById(id);
    if (!leave) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    if (leave.employeeId.toString() !== user._id.toString()) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    if (leave.status !== 'pending') {
        return res.status(400).json({ message: 'Only pending requests can be edited' });
    }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
        return res.status(400).json({ message: 'End date must be on or after start date' });
    }
    leave.leaveType = leaveType || leave.leaveType;
    leave.startDate = startDate || leave.startDate;
    leave.endDate = endDate || leave.endDate;
    leave.reason = reason || leave.reason;
    await leave.save();
    res.json(leave);
};
exports.updateLeave = updateLeave;
const deleteLeave = async (req, res) => {
    const user = req.user;
    const { id } = req.params;
    const leave = await Leave_1.default.findById(id);
    if (!leave) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    if (leave.employeeId.toString() !== user._id.toString()) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    if (leave.status !== 'pending') {
        return res.status(400).json({ message: 'Only pending requests can be cancelled' });
    }
    await leave.deleteOne();
    res.json({ message: 'Leave request cancelled' });
};
exports.deleteLeave = deleteLeave;
