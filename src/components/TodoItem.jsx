import React from "react";
import { Checkbox, Group, Text, ActionIcon, Paper } from "@mantine/core";
import { IconTrash, IconBell } from "@tabler/icons-react";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  // Fix date handling
  const getDueDate = () => {
    if (!todo.dueAt) return null;
    
    // Handle both Firestore timestamp and regular Date
    if (todo.dueAt?.seconds) {
      return new Date(todo.dueAt.seconds * 1000);
    } else if (todo.dueAt instanceof Date) {
      return todo.dueAt;
    } else if (typeof todo.dueAt === 'string') {
      return new Date(todo.dueAt);
    }
    return null;
  };

  const dueDate = getDueDate();
  const isOverdue = dueDate && new Date() > dueDate && !todo.completed;

  const formatDate = (date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Paper
      p="md"
      shadow="sm"
      radius="lg"
      style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        border: `1px solid ${isOverdue ? '#f56565' : 'rgba(255, 255, 255, 0.2)'}`,
        transition: 'all 0.3s ease',
        animation: 'fadeIn 0.5s ease'
      }}
      className="fade-in"
    >
      <Group justify="space-between" gap="xs" style={{ width: "100%" }}>
        <Group gap="sm" style={{ flex: 1 }}>
          <Checkbox
            checked={!!todo.completed}
            onChange={() => onToggle(todo)}
            mr="sm"
            size="md"
            color="green"
            styles={{
              input: {
                cursor: 'pointer',
                '&:checked': {
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  borderColor: 'transparent'
                }
              }
            }}
          />
          <div style={{ flex: 1 }}>
            <Text 
              size="md" 
              fw={500}
              style={{ 
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? '#718096' : '#2d3748', // Better color contrast
                opacity: todo.completed ? 0.7 : 1
              }}
            >
              {todo.text}
            </Text>
            {dueDate && (
              <Group gap="xs" mt={4}>
                <IconBell size={14} color={isOverdue ? '#f56565' : '#718096'} />
                <Text size="sm" c={isOverdue ? 'red' : 'dimmed'}>
                  Due: {formatDate(dueDate)}
                  {isOverdue && ' (Overdue!)'}
                </Text>
              </Group>
            )}
          </div>
        </Group>

        <ActionIcon 
          color="red" 
          variant="light" 
          onClick={() => onDelete(todo.id)}
          size="lg"
          style={{
            background: 'rgba(245, 101, 101, 0.1)',
            border: 'none'
          }}
        >
          <IconTrash size={18} />
        </ActionIcon>
      </Group>
    </Paper>
  );
};

export default TodoItem;