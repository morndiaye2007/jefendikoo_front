export interface Notification {
  id: number;
  userId: number;
  type: 'message' | 'reservation' | 'rating' | 'reminder' | 'system';
  title: string;
  message: string;
  objectId?: number;
  objectName?: string;
  senderId?: number;
  senderName?: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}