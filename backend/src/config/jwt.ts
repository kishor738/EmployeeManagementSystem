export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'change_this_secret',
  expiresIn: '8h',
};
