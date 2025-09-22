import React, { useContext } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Grades from "./Grades.jsx";
import GradesDetail from "./GradesDetail.jsx";
import "./index.css";
import { MarksProvider, MarksContext } from "./MarksContext.jsx";
import LogIn from "./LogIn.jsx";
import PrivacyPolicy from "./PrivacyPolicy.jsx";

const RootRedirect = () => {
  const { globalVariable } = useContext(MarksContext);

  if (globalVariable) {
    window.location.replace("/grades");
    return null;
  } else {
    window.location.replace("/login");
    return null;
  }
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <RootRedirect />,
      },
      {
        path: "/login",
        element: <LogIn />,
      },
      {
        path: "/grades",
        element: <GradesDetail />,
      },
      {
        path: "/grades/:grade",
        element: <Grades />,
      },
      {
        path: "privacy",
        element: <PrivacyPolicy />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <MarksProvider>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </MarksProvider>
);
