// import React from "react";
// import ReactDOM from "react-dom/client";
// import { Provider } from "react-redux";
// import { store } from "./app/store";
// import useLocalStorage from "./hooks/useLocalStorage";
// import App from "./App";

// function Root() {
//   const [persistedClients] = useLocalStorage("clients", []);
//   const [persistedProjects] = useLocalStorage("projects", []);

//   // hydrate store once
//   React.useEffect(() => {
//     if (persistedClients.length)
//       store.dispatch({ type: "clients/replaceAll", payload: persistedClients });

//     if (persistedProjects.length)
//       store.dispatch({ type: "projects/replaceAll", payload: persistedProjects });
//   }, []);

//   return (
//     <Provider store={store}>
//       <App />
//     </Provider>
//   );
// }

// ReactDOM.createRoot(document.getElementById("root")).render(<Root />);


import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import App from "./App";
import { store } from "./app/store";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
