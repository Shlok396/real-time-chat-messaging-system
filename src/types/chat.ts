export interface User {
  _id: string;
  username: string;
  email: string;
}

export interface Message {
  _id: string;
  sender: string;
  receiver: string;
  content: string;
  createdAt: string;
  clientMessageId?: string;
}