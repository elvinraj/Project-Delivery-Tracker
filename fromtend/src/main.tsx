import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ApolloProvider } from "@apollo/client/react";
import { client } from "./apolloClient";
import { store } from "./app/store";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App";

const container = document.getElementById("root");

if (container) {
  const root = createRoot(container);

  root.render(
    <StrictMode>
      <Provider store={store}>
        <ApolloProvider client={client}>
          <App />
        </ApolloProvider>
      </Provider>
    </StrictMode>,
  );
} else {
  throw new Error("Root element with ID 'root' was not found in the document.");
}

// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { ApolloProvider } from "@apollo/client/react";
// import { client } from "./apolloClient.ts";
// import { store } from "./app/store";
// import { Provider } from "react-redux";
// import "./index.css";
// import App from "./App.tsx";

// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <Provider store={store}>
//       <ApolloProvider client={client}>
//         <App />
//       </ApolloProvider>
//     </Provider>
//     {/* <h1>Ho</h1> */}
//   </StrictMode>,
// );
