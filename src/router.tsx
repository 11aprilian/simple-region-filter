import { createBrowserRouter } from "react-router-dom";
import RegionsPage, { loader as regionsLoader } from "./pages/RegionsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RegionsPage />,
    loader: regionsLoader,
  },
]);