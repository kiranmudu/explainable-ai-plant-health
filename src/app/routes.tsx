import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Analysis } from "./pages/Analysis";
import { Results } from "./pages/Results";
import { Dashboard } from "./pages/Dashboard";
import { ChatAssistant } from "./pages/ChatAssistant";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "analysis", Component: Analysis },
      { path: "results", Component: Results },
      { path: "dashboard", Component: Dashboard },
      { path: "chat", Component: ChatAssistant },
      { path: "*", Component: NotFound },
    ],
  },
]);
