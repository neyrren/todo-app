import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

import { MantineProvider, createTheme } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { AuthProvider } from "./context/AuthContext";

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";

const theme = createTheme({
  fontFamily: 'Poppins, sans-serif',
  colors: {
    brand: ['#f0f9ff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8', '#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e'],
  },
  primaryColor: 'brand',
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MantineProvider 
      theme={theme} 
      withGlobalStyles 
      withNormalizeCSS
      defaultColorScheme="light"
    >
      <AuthProvider>
        <Notifications 
          position="top-center" 
          zIndex={1000}
          containerWidth={400}
        />
        <App />
      </AuthProvider>
    </MantineProvider>
  </React.StrictMode>
);