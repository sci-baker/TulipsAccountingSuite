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
exports.SequenceService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class SequenceService {
}
exports.SequenceService = SequenceService;
_a = SequenceService;
/**
 * <summary>Gets the next sequence number for a document type.</summary>
 */
SequenceService.getNextSequence = (companyId, type, prefix) => __awaiter(void 0, void 0, void 0, function* () {
    const sequence = yield prisma.documentSequence.upsert({
        where: {
            companyId_type: {
                companyId,
                type,
            },
        },
        update: {
            lastNo: {
                increment: 1,
            },
        },
        create: {
            companyId,
            type,
            prefix: prefix || '',
            lastNo: 1,
        },
    });
    const nextNumber = sequence.lastNo.toString().padStart(6, '0');
    return sequence.prefix ? `${sequence.prefix}${nextNumber}` : nextNumber;
});
/**
 * <summary>Resets a sequence to a specific number.</summary>
 */
SequenceService.resetSequence = (companyId, type, lastNo) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.documentSequence.upsert({
        where: {
            companyId_type: {
                companyId,
                type,
            },
        },
        update: {
            lastNo,
        },
        create: {
            companyId,
            type,
            lastNo,
        },
    });
});
/**
 * <summary>Gets all sequences for a company.</summary>
 */
SequenceService.getSequences = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma.documentSequence.findMany({
        where: { companyId },
        orderBy: { type: 'asc' },
    });
});
