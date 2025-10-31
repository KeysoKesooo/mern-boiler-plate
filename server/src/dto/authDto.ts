export const registerDto = (data: any) => ({
  name: data.name?.trim(),
  email: data.email?.toLowerCase(),
  password: data.password,
});

export const userResponseDto = (user: any) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
});

export const loginDto = (data: any) => ({
  email: data.email?.toLowerCase(),
  password: data.password,
  role: data.role,
});
