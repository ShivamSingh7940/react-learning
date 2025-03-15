import api from "./api";

export const signIn = async (email: string, password: string) => {
  try {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const signOut = () => {
  localStorage.removeItem("token");
  window.location.href = "/auth/sign-in";
};
