export type UserRole = "admin" | "volunteer" | "donor";
export type UserStatus = "active" | "blocked";

export const CURRENT_USER = {
  name: "Abdur Rahman",
  email: "abdur@hemo.test",
  role: "admin" as UserRole, // change to "volunteer" or "donor" to test role UI
  status: "active" as UserStatus,
};
