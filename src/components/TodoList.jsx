import React, { useEffect, useState } from "react";
import { Stack, Loader, Center, Text } from "@mantine/core";
import { notify } from "../utils/notify";
import TodoItem from "./TodoItem";
import { useAuth } from '../hooks/useAuth';
import { supabase } from "../supabase/client";

export const TodoList = () => {
  const [todos, setTodos] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setTodos([]);
      return;
    }

    const fetchTodos = async () => {
      try {
        const { data, error } = await supabase
          .from('todos')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        console.log('Fetched todos:', data);
        setTodos(data || []);
      } catch (error) {
        console.error('Error fetching todos:', error);
        notify("Error", "Failed to load tasks", "red");
        setTodos([]);
      }
    };

    // Fetch initial todos
    fetchTodos();

    // Subscribe to real-time changes
    const subscription = supabase
      .channel('todos')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'todos',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          console.log('Real-time change received:', payload);
          fetchTodos(); // Refetch when any change occurs
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [user]);

  const toggleComplete = async (todo) => {
    try {
      const { error } = await supabase
        .from('todos')
        .update({ completed: !todo.completed })
        .eq('id', todo.id);

      if (error) throw error;
      notify("Updated", "Task status updated", "blue"); // Added notification
    } catch (err) {
      console.error("Error updating task:", err);
      notify("Error", "Failed to update task", "red");
    }
  };

  const deleteTodo = async (id) => {
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);

      if (error) throw error;
      notify("Deleted", "Task removed", "red"); // Added notification
    } catch (err) {
      console.error("Error deleting task:", err);
      notify("Error", "Failed to delete task", "red");
    }
  };

  if (todos === null) {
    return (
      <Center mt="lg">
        <Loader />
        <Text ml="md">Loading your tasks...</Text>
      </Center>
    );
  }

  if (todos.length === 0) {
    return (
      <Center mt="lg">
        <Text color="dimmed" size="lg">
          No tasks yet — add your first task above!
        </Text>
      </Center>
    );
  }

  return (
    <Stack mt="md" gap="sm">
      <Text size="sm" color="dimmed">
        {todos.length} task{todos.length !== 1 ? 's' : ''}
      </Text>
      {todos.map((todo) => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onToggle={toggleComplete} 
          onDelete={deleteTodo} 
        />
      ))}
    </Stack>
  );
};