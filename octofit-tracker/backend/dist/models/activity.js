"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Activity = void 0;
const mongoose_1 = require("mongoose");
const activitySchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    duration: { type: String, required: true },
    distance: { type: String, default: null },
    notes: { type: String, default: '' },
}, { timestamps: true });
exports.Activity = (0, mongoose_1.model)('Activity', activitySchema);
exports.default = exports.Activity;
