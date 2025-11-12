import { Container, Title, Paper, Box } from "@mantine/core";
import { AddTodoForm } from "../components/AddTodoForm";
import { TodoList } from "../components/TodoList";
import { useTodoAlarms } from "../hooks/useTodoAlarms";

const Dashboard = () => {
  useTodoAlarms();

  return (
    <Container size="md" style={{ 
      position: 'relative', 
      zIndex: 10,
      width: '100%'
    }}>
      <Paper 
        p="xl"
        shadow="lg" 
        radius="lg"
        style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          animation: 'fadeIn 0.8s ease',
          width: '100%'
        }}
        className="fade-in"
      >
        <Box mb="xl" style={{ textAlign: 'center' }}>
          <Title 
            order={1} 
            style={{
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
            }}
          >
            🚀 My BucketList
          </Title>
        </Box>

        <AddTodoForm />
        <TodoList />
      </Paper>
    </Container>
  );
};

export default Dashboard;