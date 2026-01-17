export type OnMessageData = {
  text: string;
  createdAt: Date;
  user: string;
};

export type OnDisConnectData = {
  leftAt: Date;
  user: string;
};
