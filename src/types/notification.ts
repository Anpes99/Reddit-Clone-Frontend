export type NotificationSeverity = "error" | "success" | "info";

export type GlobalNotification = {
  id: string; // from nanoid(). not db id
  type: NotificationSeverity;
  title?: string;
  message: string;
  isServerNotification?: boolean;
};
