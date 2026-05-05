import { login, register, getme } from "../services/auth.api";
import { setUser, setLoading, setError } from "../auth.slice";
import { useDispatch } from "react-redux";
export const useAuth = () => {
  const dispatch = useDispatch();
  async function handleRegister({ username, email, password }) {
    try {
      dispatch(setLoading(true));
      const response = await register({ username, email, password });
    } catch (error) {
      dispatch(
        setError(error.response?.data?.message || "Registration failed"),
      );
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function handleLogin({ email, password }) {
    try {
      dispatch(setLoading(true));
      const response = await login({ email, password });
      dispatch(setUser(response.user));
    } catch (error) {
      dispatch(setError(error.response?.data?.message || "Loggedin failed"));
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function handleGetMe() {
    try {
      dispatch(setLoading(true));
      const response = await getme();
      dispatch(setUser(response.user));
    } catch (error) {
      dispatch(
        setError(error.response?.data?.message || "Failed to fetch user data"),
      );
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    handleRegister,
    handleLogin,
    handleGetMe,
  };
};
