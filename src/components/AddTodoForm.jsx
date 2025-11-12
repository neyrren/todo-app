import React, { useState } from "react";
import { Group, TextInput, Button, Stack, Paper } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { IconPlus } from "@tabler/icons-react";
import { useAuth } from "../context/AuthContext";
import { notify } from "../utils/notify";

export const AddTodoForm = () => {
  const [text, setText] = useState("");
  const [dueAt, setDueAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleAdd = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    
    try {
      // Get existing todos
      const storedTodos = localStorage.getItem(`todos-${user.uid}`);
      const todos = storedTodos ? JSON.parse(storedTodos) : [];
      
      // Create new todo
      const newTodo = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
        userId: user.uid,
        dueAt: dueAt ? dueAt.toISOString() : null
      };
      
      // Save to localStorage
      const updatedTodos = [newTodo, ...todos];
      localStorage.setItem(`todos-${user.uid}`, JSON.stringify(updatedTodos));
      
      // Clear form
      setText("");
      setDueAt(null);
      notify("Success", "Task added successfully!", "green");
      
      // Refresh the page to show new todo
      window.dispatchEvent(new Event('storage'));
      
    } catch (err) {
      console.error("Error adding task:", err);
      notify("Error", "Failed to add task", "red");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleAdd();
    }
  };

  return (
    <Paper 
      p="lg" 
      shadow="md" 
      radius="lg"
      style={{
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.3)'
      }}
    >
      <Stack gap="md">
        <Group style={{ width: "100%" }} wrap="nowrap" gap="sm">
          <TextInput
            placeholder="What needs to be done?..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ flex: 1 }}
            size="md"
            disabled={loading}
            styles={{
              input: {
                border: 'none',
                borderBottom: '2px solid #e2e8f0',
                borderRadius: '0',
                background: 'transparent',
                fontSize: '16px',
                paddingLeft: '0',
                color: '#2d3748',
                fontWeight: 500,
                '&:focus': {
                  borderBottomColor: '#38bdf8',
                }
              }
            }}
          />
          <Button 
            onClick={handleAdd}
            loading={loading}
            disabled={!text.trim() || loading}
            leftSection={<IconPlus size={16} />}
            size="md"
            style={{
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              border: 'none',
              flexShrink: 0
            }}
          >
            Add
          </Button>
        </Group>

        <DateTimePicker
          value={dueAt}
          onChange={setDueAt}
          placeholder="Set due date (optional)"
          size="sm"
          disabled={loading}
          clearable
        />
      </Stack>
    </Paper>
  );
};