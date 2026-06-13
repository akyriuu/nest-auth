"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRefreshToken = generateRefreshToken;
exports.hashToken = hashToken;
exports.getRefreshTokenExpiry = getRefreshTokenExpiry;
const node_crypto_1 = require("node:crypto");
function generateRefreshToken() {
    return (0, node_crypto_1.randomBytes)(40).toString('hex');
}
function hashToken(token) {
    return (0, node_crypto_1.createHash)('sha256').update(token).digest('hex');
}
function getRefreshTokenExpiry() {
    const day = Number(process.env.REFRESH_TOKEN_EXPIRY_DAYS || 7);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + day);
    return expiresAt;
}
//# sourceMappingURL=token.util.js.map