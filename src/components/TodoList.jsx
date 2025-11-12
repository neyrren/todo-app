import React, { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, doc, updateDoc, deleteDoc, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import { Stack, Loader, Center, Text, Alert, Button } from "@mantine/core";
import { notify } from "../utils/notify";
import TodoItem from "./TodoItem";
import { IconRefresh } from "@tabler/icons-react";

export const TodoList = () => {
  const [todos, setTodos] = useState(null);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setTodos([]);
      return;
    }

    console.log("🔄 Setting up Firestore listener for user:", user.uid);
    
    const q = query(
      collection(db, "todos"), 
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    
    const unsub = onSnapshot(q, 
      (snapshot) => {
        console.log("✅ Firestore snapshot received:", snapshot.docs.length, "todos");
        const data = snapshot.docs.map((doc) => {
          const todoData = doc.data();
          return {
            id: doc.id,
            text: todoData.text || '',
            completed: todoData.completed || false,
            createdAt: todoData.createdAt,
            dueAt: todoData.dueAt,
            userId: todoData.userId
          };
        });
        setTodos(data);
        setError(null);
      },
      (error) => {
        console.error("❌ Firestore error:", error);
        setError(error.message);
        notify("Error", "Failed to load tasks", "red");
      }
    );

    return () => {
      console.log("🧹 Cleaning up Firestore listener");
      unsub();
    };
  }, [user]);

  const toggleComplete = async (todo) => {
    try {
      await updateDoc(doc(db, "todos", todo.id), { 
        completed: !todo.completed 
      });
    } catch (err) {
      console.error("Error updating task:", err);
      notify("Error", "Failed to update task", "red");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteDoc(doc(db, "todos", id));
    } catch (err) {
      console.error("Error deleting task:", err);
      notify("Error", "Failed to delete task", "red");
    }
  };

  const retryConnection = () => {
    setTodos(null);
    setError(null);
  };

  if (error) {
    return (
      <Center mt="lg">
        <Alert color="red" title="Connection Error" style={{ maxWidth: 500 }}>
          <Text mb="md">{error}</Text>
          <Button 
            leftSection={<IconRefresh size={16} />}
            onClick={retryConnection}
            color="red"
          >
            Retry Connection
          </Button>
        </Alert>
      </Center>
    );
  }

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