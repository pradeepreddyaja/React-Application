import axios from "axios";

const API = axios.create({baseURL:"localhost:5000/users"})

// Register new user
export const registerUser = async (email, password) => {
  const { data: existing } = await API.get(`/users?email=${email}`);
  if (existing.length > 0) throw new Error("Email already registered");

  await API.post("/users", { email, password, resetToken: "" });
  return "Registration successful!";
};

// Login user
export const loginUser = async (email, password) => {
  const { data: users } = await API.get(`/users?email=${email}&password=${password}`);
  if (users.length === 0) throw new Error("Invalid email or password");
  return "Login successful!";
};

// Forgot password
export const forgetPassword = async (email) => {
  const { data: users } = await API.get(`/users?email=${email}`);
  if (users.length === 0) throw new Error("User not found");

  const user = users[0];
  const token = Math.random().toString(36).slice(2);

  await API.patch(`/users/${user.id}`, { resetToken: token });
  return token; 
};

// Reset password
export const resetPassword = async (token, newPassword) => {
  const { data: users } = await API.get(`/users?resetToken=${token}`);
  if (users.length === 0) throw new Error("Invalid or expired token");

  const user = users[0];
  await API.patch(`/users/${user.id}`, { password: newPassword, resetToken: "" });
  return "Password reset successful!";
};