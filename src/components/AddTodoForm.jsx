import React, { useState } from "react";
import { Group, TextInput, Button, Stack, Paper } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { IconPlus } from "@tabler/icons-react";
import { supabase } from "../supabase/client";
import { notify } from "../utils/notify";
import { useAuth } from '../hooks/useAuth';

export const AddTodoForm = () => {
  const [text, setText] = useState("");
  const [dueAt, setDueAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleAdd = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    
    try {
      // Insert the todo without expecting data back
      const { error } = await supabase
        .from('todos')
        .insert({
          text: text.trim(),
          due_at: dueAt,
          user_id: user.id
        });

      if (error) throw error;

      setText("");
      setDueAt(null);
      notify("Success", "Task added successfully!", "green");
      
    } catch (err) {
      console.error("Error adding task:", err);
      notify("Error", "Failed to add task: " + err.message, "red");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleAdd();
    }
  };

  const canSubmit = text.trim() && !loading;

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
      className="fade-in"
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
                },
                '&:disabled': {
                  opacity: 0.6
                }
              }
            }}
          />
          <Button 
            onClick={handleAdd}
            loading={loading}
            disabled={!canSubmit}
            leftSection={<IconPlus size={16} />}
            size="md"
            style={{
              background: canSubmit 
                ? 'linear-gradient(45deg, #667eea, #764ba2)'
                : '#e2e8f0',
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
          styles={{
            input: {
              background: 'rgba(255, 255, 255, 0.9)',
              border: '1px solid #e2e8f0',
              '&:focus': {
                borderColor: '#38bdf8',
              },
              '&:disabled': {
                opacity: 0.6
              }
            }
          }}
        />
      </Stack>
    </Paper>
  );
};