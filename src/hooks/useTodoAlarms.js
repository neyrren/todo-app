import { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { notify } from '../utils/notify';

export const useTodoAlarms = () => {
  const { user } = useAuth();
  const alarmCache = useRef(new Set());

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "todos"), where("userId", "==", user.uid));
    const unsub = onSnapshot(q, (snapshot) => {
      const now = new Date();
      
      snapshot.docs.forEach(doc => {
        const todo = { id: doc.id, ...doc.data() };
        
        if (todo.dueAt && !todo.completed) {
          const dueDate = new Date(todo.dueAt.seconds * 1000);
          const timeDiff = dueDate - now;
          const todoKey = `${todo.id}_alarm`;
          
          // Check if due within 5 minutes and not already notified
          if (timeDiff > 0 && timeDiff <= 5 * 60 * 1000 && !alarmCache.current.has(todoKey)) {
            alarmCache.current.add(todoKey);
            
            // Browser notification
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("⏰ Task Due Soon!", {
                body: `"${todo.text}" is due in ${Math.ceil(timeDiff / 60000)} minutes`,
                icon: "/favicon.ico",
                requireInteraction: true
              });
            }
            
            // In-app notification
            notify(
              "⏰ Task Due Soon!",
              `"${todo.text}" is due in ${Math.ceil(timeDiff / 60000)} minutes`,
              "orange"
            );
            
            // Play sound (optional)
            playAlarmSound();
          }

          // Check if task is overdue
          if (timeDiff < 0 && !alarmCache.current.has(`${todo.id}_overdue`)) {
            alarmCache.current.add(`${todo.id}_overdue`);
            notify(
              "⚠️ Task Overdue!",
              `"${todo.text}" is overdue!`,
              "red"
            );
          }
        }
      });
    });

    return () => unsub();
  }, [user]);

  const playAlarmSound = () => {
    try {
      // Create a simple beep sound using Web Audio API
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(context.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 1);
      
      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 1);
    } catch (error) {
      console.log('Audio not supported');
    }
  };

  // Request notification permission on component mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          console.log("Notification permission granted");
        }
      });
    }
  }, []);

  return null;
};