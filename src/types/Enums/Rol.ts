export const Rol = {
  ADMIN: "ADMIN",
  USER: "USER",
} as const;

export type Rol = (typeof Rol)[keyof typeof Rol];
