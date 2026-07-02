import { Request, Response } from 'express';
import Leave from '../models/Leave';
import User from '../models/User';

export const getPendingLeaves = async (req: Request, res: Response) => {
  try {
    const leaves = await Leave.find({ status: 'pending' }).populate('employeeId', 'name email department');
    res.json(leaves);
  } catch (error: any) {
    console.error('Error fetching pending leaves:', error);
    res.status(500).json({ message: 'Failed to fetch pending leaves' });
  }
};

export const approveLeave = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { managerComments } = req.body;
    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }
    leave.status = 'approved';
    leave.managerComments = managerComments || leave.managerComments;
    await leave.save();
    res.json(leave);
  } catch (error: any) {
    console.error('Error approving leave:', error);
    res.status(500).json({ message: 'Failed to approve leave' });
  }
};

export const rejectLeave = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { managerComments } = req.body;
    if (!managerComments) {
      return res.status(400).json({ message: 'Manager comment is required for rejection' });
    }
    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }
    leave.status = 'rejected';
    leave.managerComments = managerComments;
    await leave.save();
    res.json(leave);
  } catch (error: any) {
    console.error('Error rejecting leave:', error);
    res.status(500).json({ message: 'Failed to reject leave' });
  }
};

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await User.find({ role: 'employee' }).select('-password');
    res.json(employees);
  } catch (error: any) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ message: 'Failed to fetch employees' });
  }
};

export const getEmployeeHistory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Invalid employee ID format' });
    }
    
    const leaves = await Leave.find({ employeeId: id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error: any) {
    console.error('Error fetching employee history:', error);
    res.status(500).json({ message: 'Failed to fetch employee history' });
  }
};
