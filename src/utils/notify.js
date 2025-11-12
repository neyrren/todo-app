import { notifications } from "@mantine/notifications";

export const notify = (title, message, color = "blue") => {
  notifications.show({
    title,
    message,
    color,
    position: "top-right",
    autoClose: 5000,
  });
};