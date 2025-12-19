import express from 'express';
import { 
  registerUser, 
  login, 
  logout, 
  getUserById, 
  updateUser ,
   getAllUsers,
   deleteUser
} from '../controllers/userController.js';
import { protect } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', login);

router.post('/logout', logout);
router.get("/", protect, adminOnly, getAllUsers);

router.get('/:id', getUserById);

router.put('/:id', updateUser);


router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
