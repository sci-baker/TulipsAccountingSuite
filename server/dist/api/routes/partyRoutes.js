"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const PartyController_1 = require("../controllers/PartyController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * Routes for managing Parties (Customers & Suppliers)
 * Mounted at: /api/parties
 */
// POST /api/parties - Create a new party (customer or supplier)
router.post('/', AuthMiddleware_1.AuthMiddleware, PartyController_1.PartyController.createParty);
// GET /api/parties - Get all parties, optionally filtered by type (query param: ?type=CUSTOMER|SUPPLIER|BOTH)
router.get('/', AuthMiddleware_1.AuthMiddleware, PartyController_1.PartyController.getParties);
// GET /api/parties/:id - Get a specific party by ID
router.get('/:id', AuthMiddleware_1.AuthMiddleware, PartyController_1.PartyController.getPartyById);
// PUT /api/parties/:id - Update a party
router.put('/:id', AuthMiddleware_1.AuthMiddleware, PartyController_1.PartyController.updateParty);
// DELETE /api/parties/:id - Delete (soft delete) a party
router.delete('/:id', AuthMiddleware_1.AuthMiddleware, PartyController_1.PartyController.deleteParty);
exports.default = router;
