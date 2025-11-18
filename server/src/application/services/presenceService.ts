const onlineUsers = new Map<string, Set<string>>();

export const presenceService = {
  connect: (userId: string, socketId: string) => {
    const connections = onlineUsers.get(userId) ?? new Set<string>();
    connections.add(socketId);
    onlineUsers.set(userId, connections);
    return presenceService.snapshot();
  },
  disconnect: (userId: string, socketId: string) => {
    const connections = onlineUsers.get(userId);
    if (connections) {
      connections.delete(socketId);
      if (connections.size === 0) {
        onlineUsers.delete(userId);
      } else {
        onlineUsers.set(userId, connections);
      }
    }
    return presenceService.snapshot();
  },
  isOnline: (userId: string) => onlineUsers.has(userId),
  snapshot: () => Array.from(onlineUsers.keys()),
};
