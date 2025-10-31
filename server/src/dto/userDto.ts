import { IUser } from '../models/userModel';

export const userToDto = (user: IUser) => ({
  id: user.id,
  name: user.name,
  email: user.email
});
