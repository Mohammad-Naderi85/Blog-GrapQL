import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { ThemeProvider } from "@mui/material/styles";

import "./index.css";
import App from "./App.jsx";
import theme from "./mui/theme.js";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://eu-west-2.cdn.hygraph.com/content/cmxi330ke09g907w129ta5iuk/master",
  }),
  cache: new InMemoryCache(),
});

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <ApolloProvider client={client}>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </ApolloProvider>,
  // </StrictMode>,
);
