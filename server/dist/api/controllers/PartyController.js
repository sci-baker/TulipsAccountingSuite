"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartyController = void 0;
const PartyService_1 = require("../../services/PartyService");
class PartyController {
}
exports.PartyController = PartyController;
_a = PartyController;
/**
 * <summary>Creates a new party (customer or supplier).</summary>
 */
PartyController.createParty = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { type, name, email, phone, address } = req.body;
    try {
        const party = yield PartyService_1.PartyService.createParty(Number(req.user.companyId), {
            type,
            name,
            email,
            phone,
            address,
        });
        res.status(201).json(party);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Gets all parties for the company, optionally filtered by type.</summary>
 */
PartyController.getParties = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const type = req.query.type; // Optional filter: CUSTOMER, SUPPLIER, or BOTH
        const parties = yield PartyService_1.PartyService.getParties(Number(req.user.companyId), type);
        res.status(200).json(parties);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Gets a party by ID.</summary>
 */
PartyController.getPartyById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const party = yield PartyService_1.PartyService.getPartyById(id, Number(req.user.companyId));
        if (!party)
            return res.status(404).json({ message: 'Party not found' });
        res.status(200).json(party);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Updates a party.</summary>
 */
PartyController.updateParty = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const updated = yield PartyService_1.PartyService.updateParty(id, Number(req.user.companyId), req.body);
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Deletes (soft deletes) a party.</summary>
 */
PartyController.deleteParty = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield PartyService_1.PartyService.deleteParty(id, Number(req.user.companyId));
        res.status(200).json({ message: 'Party deleted successfully' });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
