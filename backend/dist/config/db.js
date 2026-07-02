"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/elms';
    const dbName = process.env.MONGO_DB_NAME || 'elms';
    mongoose_1.default.set('strictQuery', false);
    if (!uri) {
        throw new Error('MONGODB_URI is not defined in environment variables');
    }
    await mongoose_1.default.connect(uri, {
        dbName,
    });
    const connectionType = uri.startsWith('mongodb+srv') ? 'MongoDB Atlas' : 'Local MongoDB';
    console.log(`${connectionType} connected to database: ${dbName}`);
};
exports.default = connectDB;
