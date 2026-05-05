import React, { useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./app.routes";
import { useSelector } from "react-redux";
import { useAuth } from "../Features/Auth/Hooks/UseAuth";

const App = () => {
  const { handleGetMe } = useAuth();

  useEffect(() => {
    handleGetMe();
  }, []);

  return <RouterProvider router={router}></RouterProvider>;
};

export default App;
