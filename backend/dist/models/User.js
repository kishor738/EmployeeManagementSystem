"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const UserSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    department: { type: String, default: '' },
    role: { type: String, enum: ['employee', 'manager'], default: 'employee' },
}, { timestamps: true });
exports.default = (0, mongoose_1.model)('User', UserSchema);
