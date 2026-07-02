"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = void 0;
const getProfile = async (req, res) => {
    const user = req.user;
    res.json(user);
};
exports.getProfile = getProfile;
