import { Outlet } from "react-router-dom";
import DarkToggle from "./DarkMode";

export default function App() {
  return (
    <div className="relative min-h-screen h-full">
      <Outlet />
    </div>
  );
}
