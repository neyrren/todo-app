import { useState } from "react";
import { TextInput, PasswordInput, Button, Paper, Title, Text, Group, LoadingOverlay, Stack } from "@mantine/core";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import { notify } from "../utils/notify";
import { IconMail, IconLock, IconArrowRight } from "@tabler/icons-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      notify("Error", "Please fill in all fields", "red");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      notify("Welcome back!", "You have successfully logged in", "green");
      navigate("/");
    } catch (error) {
      notify("Error", error.message, "red");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px'
    }}>
      <Paper 
        p="lg"
        shadow="lg" 
        radius="lg" 
        w={350} // Fixed width - not responsive
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          animation: 'fadeIn 0.8s ease',
          position: 'relative'
        }}
        className="fade-in"
      >
        <LoadingOverlay visible={loading} overlayBlur={2} />
        
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <Title 
            order={2}
            style={{
              background: 'linear-gradient(45deg, #fff, #e0f2fe)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: '1.8rem',
              marginBottom: 8
            }}
          >
            Welcome Back
          </Title>
          <Text color="white" size="sm" style={{ opacity: 0.8 }}>
            Sign in to continue
          </Text>
        </div>

        <Stack spacing="md">
          <TextInput
            label={
              <Text color="white" weight={500} size="sm">
                Email Address
              </Text>
            }
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            size="md"
            leftSection={<IconMail size={18} color="white" />}
            styles={{
              input: {
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white',
                borderRadius: '8px',
                fontSize: '14px',
                height: '45px',
                '&:focus': {
                  borderColor: 'rgba(255, 255, 255, 0.6)',
                  boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.1)'
                },
                '&::placeholder': {
                  color: 'rgba(255, 255, 255, 0.5)'
                }
              },
              label: {
                marginBottom: 6
              }
            }}
          />

          <PasswordInput
            label={
              <Text color="white" weight={500} size="sm">
                Password
              </Text>
            }
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            visible={visible}
            onVisibilityChange={setVisible}
            size="md"
            leftSection={<IconLock size={18} color="white" />}
            styles={{
              input: {
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white',
                borderRadius: '8px',
                fontSize: '14px',
                height: '45px',
                '&:focus': {
                  borderColor: 'rgba(255, 255, 255, 0.6)',
                  boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.1)'
                },
                '&::placeholder': {
                  color: 'rgba(255, 255, 255, 0.5)'
                }
              },
              innerInput: {
                color: 'white',
                fontSize: '14px',
                '&::placeholder': {
                  color: 'rgba(255, 255, 255, 0.5)'
                }
              },
              label: {
                marginBottom: 6
              }
            }}
          />

          <Button 
            fullWidth 
            size="md"
            onClick={handleLogin}
            loading={loading}
            rightSection={!loading && <IconArrowRight size={18} />}
            style={{
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              border: 'none',
              borderRadius: '8px',
              height: '45px',
              fontSize: '14px',
              fontWeight: 600,
              marginTop: 8
            }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>

          <Group justify="center" mt="md">
            <Text color="white" size="sm" style={{ opacity: 0.7 }}>
              Don't have an account?
            </Text>
            <Button 
              variant="subtle" 
              size="sm" 
              onClick={() => navigate("/signup")}
              style={{
                color: 'white',
                fontWeight: 600,
                fontSize: '14px',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              Sign Up
            </Button>
          </Group>
        </Stack>

        <div style={{ 
          marginTop: 25,
          padding: 15, 
          background: 'rgba(255, 255, 255, 0.05)', 
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <Text color="white" size="xs" align="center" style={{ opacity: 0.6, lineHeight: 1.4 }}>
            Demo: test@example.com / password123
          </Text>
        </div>
      </Paper>
    </div>
  );
};

export default Login;