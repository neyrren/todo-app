import { useState } from "react";
import { TextInput, PasswordInput, Button, Paper, Title, Text, Group, LoadingOverlay, Stack } from "@mantine/core";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import { notify } from "../utils/notify";
import { IconMail, IconLock, IconArrowRight } from "@tabler/icons-react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      notify("Error", "Please fill in all fields", "red");
      return;
    }

    if (password !== confirmPassword) {
      notify("Error", "Passwords do not match", "red");
      return;
    }

    if (password.length < 6) {
      notify("Error", "Password should be at least 6 characters", "red");
      return;
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      notify("Success", "Account created successfully!", "green");
      navigate("/");
    } catch (error) {
      notify("Error", error.message, "red");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSignup();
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
        w={350} // Same fixed width as login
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
            Create Account
          </Title>
          <Text color="white" size="sm" style={{ opacity: 0.8 }}>
            Join us and get organized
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

          <PasswordInput
            label={
              <Text color="white" weight={500} size="sm">
                Confirm Password
              </Text>
            }
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
            onClick={handleSignup}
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
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>

          <Group justify="center" mt="md">
            <Text color="white" size="sm" style={{ opacity: 0.7 }}>
              Already have an account?
            </Text>
            <Button 
              variant="subtle" 
              size="sm" 
              onClick={() => navigate("/login")}
              style={{
                color: 'white',
                fontWeight: 600,
                fontSize: '14px',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              Sign In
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
            Use a strong password for security
          </Text>
        </div>
      </Paper>
    </div>
  );
};

export default Signup;