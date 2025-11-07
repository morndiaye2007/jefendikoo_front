export interface Message {
  id: number;
  senderId: number;
  senderName: string;
  senderAvatar: string;
  receiverId: number;
  objectId: number;
  objectName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: number;
  participants: {
    id: number;
    name: string;
    avatar: string;
  }[];
  objectId: number;
  objectName: string;
  objectImage: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}