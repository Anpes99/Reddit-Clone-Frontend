// Used by every test (see setupTests.js) so that importing a component never
// opens a real Socket.IO connection. Tests can trigger server events with
// socket.emitServerEvent(eventName, payload).
type Handler = (payload: unknown) => void;

const handlers: Record<string, Handler[]> = {};

const socket = {
  auth: {},
  connected: true,
  emit: jest.fn(),
  connect: jest.fn(),
  disconnect: jest.fn(),
  on: jest.fn((eventName: string, handler: Handler) => {
    handlers[eventName] = [...(handlers[eventName] || []), handler];
  }),
  off: jest.fn((eventName: string, handler: Handler) => {
    handlers[eventName] = (handlers[eventName] || []).filter(
      (registered) => registered !== handler,
    );
  }),
  emitServerEvent: (eventName: string, payload: unknown) => {
    (handlers[eventName] || []).forEach((handler) => handler(payload));
  },
};

export default socket;
