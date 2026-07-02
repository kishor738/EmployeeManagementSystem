import { Request, Response } from 'express';
import Leave from '../models/Leave';

export const createLeave = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { leaveType, startDate, endDate, reason } = req.body;
  if (!leaveType || !startDate || !endDate || !reason) {
    return res.status(400).json({ message: 'All leave fields are required' });
  }
  if (new Date(endDate) < new Date(startDate)) {
    return res.status(400).json({ message: 'End date must be on or after start date' });
  }

  const leave = await Leave.create({
    employeeId: user._id,
    leaveType,
    startDate,
    endDate,
    reason,
    status: 'pending',
  });

  res.status(201).json(leave);
};

export const getLeaves = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const leaves = await Leave.find({ employeeId: user._id }).sort({ createdAt: -1 });
  res.json(leaves);
};

export const getLeaveById = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const leave = await Leave.findById(id).populate('employeeId', 'name email department');
  if (!leave) {
    return res.status(404).json({ message: 'Leave request not found' });
  }
  if (user.role === 'employee' && leave.employeeId.toString() !== user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.json(leave);
};

export const updateLeave = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { leaveType, startDate, endDate, reason } = req.body;

  const leave = await Leave.findById(id);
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

export const deleteLeave = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const leave = await Leave.findById(id);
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
