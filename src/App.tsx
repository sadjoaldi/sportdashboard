import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import "./styles/app.css";
function App() {
  return (
    <div className="app-container">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
