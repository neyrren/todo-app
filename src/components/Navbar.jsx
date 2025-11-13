import React from "react";
import { AppShell, Container, Group, Button, Text, Avatar, Menu, Burger, ActionIcon } from "@mantine/core";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from '../hooks/useAuth';
import { notify } from "../utils/notify";
import { useDisclosure } from "@mantine/hooks";
import { IconLogout, IconUser, IconSun, IconMoon } from "@tabler/icons-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [opened, { toggle }] = useDisclosure(false);

  const handleLogout = async () => {
    try {
      await logout();
      notify("Logged out", "You have been logged out", "yellow");
      navigate("/login");
    } catch (err) {
      notify("Error", err.message, "red");
    }
  };

  // Don't show navbar on auth pages if user is not logged in
  if (!user && (location.pathname === '/login' || location.pathname === '/signup')) {
    return null;
  }

  return (
    <AppShell.Header style={{ 
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      border: 'none',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      position: 'relative',
      zIndex: 1000
    }}>
      <Container size="lg" style={{ height: "100%" }}>
        <Group justify="space-between" align="center" style={{ height: "100%" }} wrap="nowrap">
          {/* Logo */}
          <Text fw={700} size="xl" style={{ 
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Poppins, sans-serif',
            flexShrink: 0
          }}>
            📝 TodoMaster
          </Text>

          {/* Navigation Items */}
          <Group gap="md" visibleFrom="sm" style={{ flex: 1, justifyContent: 'flex-end' }}>
            {user ? (
              <Group gap="sm">
                <Avatar 
                  size="sm" 
                  color="blue" 
                  radius="xl"
                  style={{ border: '2px solid #667eea' }}
                >
                  {user.email?.charAt(0).toUpperCase()}
                </Avatar>
                <Text size="sm" c="dark" fw={500} truncate>
                  {user.email}
                </Text>
                <Button 
                  variant="light" 
                  size="sm" 
                  onClick={handleLogout}
                  leftSection={<IconLogout size={16} />}
                  style={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none'
                  }}
                >
                  Logout
                </Button>
              </Group>
            ) : (
              <Group gap="sm">
                <Button 
                  variant="light" 
                  size="sm" 
                  onClick={() => navigate("/login")}
                  style={{
                    background: 'rgba(255, 255, 255, 0.3)',
                    color: '#667eea',
                    border: '1px solid #667eea'
                  }}
                >
                  Login
                </Button>
                <Button 
                  size="sm" 
                  onClick={() => navigate("/signup")}
                  style={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none'
                  }}
                >
                  Sign up
                </Button>
              </Group>
            )}
          </Group>

          {/* Mobile Menu */}
          <Menu shadow="md" width={200} position="bottom-end">
            <Menu.Target>
              <Burger 
                opened={opened} 
                onClick={toggle} 
                hiddenFrom="sm"
                color="dark"
              />
            </Menu.Target>

            <Menu.Dropdown>
              {user ? (
                <>
                  <Menu.Label>
                    <Text size="sm" truncate>
                      {user.email}
                    </Text>
                  </Menu.Label>
                  <Menu.Item
                    leftSection={<IconUser size={14} />}
                    onClick={() => navigate("/")}
                  >
                    Dashboard
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item
                    color="red"
                    leftSection={<IconLogout size={14} />}
                    onClick={handleLogout}
                  >
                    Logout
                  </Menu.Item>
                </>
              ) : (
                <>
                  <Menu.Item onClick={() => navigate("/login")}>
                    Login
                  </Menu.Item>
                  <Menu.Item onClick={() => navigate("/signup")}>
                    Sign Up
                  </Menu.Item>
                </>
              )}
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Container>
    </AppShell.Header>
  );
};

export default Navbar;