import { Request, Response } from 'express';
import * as userService from '../services/UserService';
import { registerDto } from '../dto/authDto';
import { userToDto } from '../dto/userDto';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const userData = registerDto(req.body);
    const user = await userService.register(userData);
    res.status(201).json(userToDto(user));
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
