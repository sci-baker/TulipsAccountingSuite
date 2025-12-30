import { Router } from 'express';
import { PartyController } from '../controllers/PartyController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';

const router = Router();

/**
 * Routes for managing Parties (Customers & Suppliers)
 * Mounted at: /api/parties
 */

// POST /api/parties - Create a new party (customer or supplier)
router.post('/', AuthMiddleware, PartyController.createParty);

// GET /api/parties - Get all parties, optionally filtered by type (query param: ?type=CUSTOMER|SUPPLIER|BOTH)
router.get('/', AuthMiddleware, PartyController.getParties);

// GET /api/parties/:id - Get a specific party by ID
router.get('/:id', AuthMiddleware, PartyController.getPartyById);

// PUT /api/parties/:id - Update a party
router.put('/:id', AuthMiddleware, PartyController.updateParty);

// DELETE /api/parties/:id - Delete (soft delete) a party
router.delete('/:id', AuthMiddleware, PartyController.deleteParty);

export default router;

