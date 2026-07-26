import { useReducer, useLayoutEffect } from "react";
import { AuthContext } from "./authContext";

const authReducer = (state, action) => {
  switch (action.type) {
    case "RESTORE":
      return {
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };
    case "LOGIN":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
      };
    case "LOGOUT":
      return {
        user: null,
        token: null,
        loading: false,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    loading: true,
  });

  // Initialize auth state from localStorage on mount
  useLayoutEffect(() => {
    try {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (storedToken && storedUser) {
        dispatch({
          type: "RESTORE",
          payload: {
            token: storedToken,
            user: JSON.parse(storedUser),
          },
        });
      } else {
        dispatch({
          type: "RESTORE",
          payload: {
            token: null,
            user: null,
          },
        });
      }
    } catch (error) {
      console.error("Failed to load auth state:", error);
      dispatch({
        type: "RESTORE",
        payload: {
          token: null,
          user: null,
        },
      });
    }
  }, []);

  const login = (userData, authToken) => {
    dispatch({
      type: "LOGIN",
      payload: {
        user: userData,
        token: authToken,
      },
    });
    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const isAuthenticated = !!state.token;

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        token: state.token,
        loading: state.loading,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
