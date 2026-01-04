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
exports.PartyService = void 0;
const db_1 = require("../config/db");
class PartyService {
}
exports.PartyService = PartyService;
_a = PartyService;
/**
 * <summary>Creates a new party (customer or supplier).</summary>
 */
PartyService.createParty = (companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.party.create({
        data: {
            companyId,
            type: data.type,
            name: data.name,
            email: data.email,
            phone: data.phone,
            address: data.address,
        },
    });
});
/**
 * <summary>Gets all parties for a company, optionally filtered by type.</summary>
 */
PartyService.getParties = (companyId, type) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.party.findMany({
        where: Object.assign(Object.assign({ companyId }, (type && { type })), { isActive: true }),
        orderBy: { name: 'asc' },
    });
});
/**
 * <summary>Gets a party by ID.</summary>
 */
PartyService.getPartyById = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.party.findFirst({
        where: {
            id,
            companyId,
        },
        include: {
            salesInvoices: true,
            purchaseBills: true,
        },
    });
});
/**
 * <summary>Updates a party.</summary>
 */
PartyService.updateParty = (id, companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    // Verify party belongs to company
    const party = yield db_1.prisma.party.findFirst({
        where: { id, companyId },
    });
    if (!party) {
        throw new Error('Party not found');
    }
    return yield db_1.prisma.party.update({
        where: { id },
        data,
    });
});
/**
 * <summary>Deletes (soft deletes) a party by setting isActive to false.</summary>
 */
PartyService.deleteParty = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    // Verify party belongs to company
    const party = yield db_1.prisma.party.findFirst({
        where: { id, companyId },
    });
    if (!party) {
        throw new Error('Party not found');
    }
    return yield db_1.prisma.party.update({
        where: { id },
        data: { isActive: false },
    });
});
