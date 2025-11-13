import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "@mantine/core";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import { useAuth } from "./hooks/useAuth";
import "./App.css";

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="background-animation">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
          </div>
        </div>
        
        {user ? (
          // Show AppShell with header only for authenticated users
          <AppShell
            header={{ height: 70 }}
            padding="md"
          >
            <AppShell.Header>
              <Navbar />
            </AppShell.Header>

            <AppShell.Main style={{ 
              background: 'transparent',
              minHeight: 'calc(100vh - 70px)',
              paddingTop: '90px'
            }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </AppShell.Main>
          </AppShell>
        ) : (
          // Show auth pages without header
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;