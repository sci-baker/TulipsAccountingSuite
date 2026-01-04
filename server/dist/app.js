"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const userRoutes_1 = __importDefault(require("./api/routes/userRoutes"));
const authRoutes_1 = __importDefault(require("./api/routes/authRoutes"));
const companyRoutes_1 = __importDefault(require("./api/routes/companyRoutes"));
const accountRoutes_1 = __importDefault(require("./api/routes/accountRoutes"));
const inventoryRoutes_1 = __importDefault(require("./api/routes/inventoryRoutes"));
const invoiceRoutes_1 = __importDefault(require("./api/routes/invoiceRoutes"));
const partyRoutes_1 = __importDefault(require("./api/routes/partyRoutes"));
const settingsRoutes_1 = __importDefault(require("./api/routes/settingsRoutes"));
const LoggingMiddleware_1 = require("./api/middlewares/LoggingMiddleware");
const ErrorMiddleware_1 = require("./api/middlewares/ErrorMiddleware");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Logging middleware (optional - can be disabled in production)
if (process.env.NODE_ENV !== 'production') {
    app.use(LoggingMiddleware_1.LoggingMiddleware);
}
// Routes
app.use('/api/users', userRoutes_1.default);
app.use('/api/auth', authRoutes_1.default);
app.use('/api/companies', companyRoutes_1.default);
app.use('/api', accountRoutes_1.default);
app.use('/api', inventoryRoutes_1.default);
app.use('/api', invoiceRoutes_1.default);
app.use('/api/parties', partyRoutes_1.default);
app.use('/api/settings', settingsRoutes_1.default);
// Error handling middleware (must be last)
app.use(ErrorMiddleware_1.ErrorMiddleware);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
