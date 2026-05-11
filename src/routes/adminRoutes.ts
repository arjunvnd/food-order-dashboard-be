import { Router } from 'express';
import { requireAuth } from '../middlewares/auth';
import { requireRole } from '../middlewares/rbac';
import {
  getTables,
  createTable,
  updateTable,
  deleteTable,
} from '../controllers/tableController';
import {
  listVendors,
  onboardVendor,
  resetVendorPassword,
  deactivateVendor,
} from '../controllers/adminVendorController';

const router = Router();

// All admin routes require a valid JWT and the ADMIN role
router.use(requireAuth, requireRole('ADMIN'));

// Tables
router.get('/tables', getTables);
router.post('/tables', createTable);
router.put('/tables/:tableId', updateTable);
router.delete('/tables/:tableId', deleteTable);

// Vendors
router.get('/vendors', listVendors);
router.post('/vendors', onboardVendor);
router.patch('/vendors/:vendorId/reset-password', resetVendorPassword);
router.patch('/vendors/:vendorId/deactivate', deactivateVendor);

export default router;
