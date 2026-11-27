import {
  combineReducers,
  configureStore,
  createListenerMiddleware,
  type TypedStartListening,
} from "@reduxjs/toolkit";
import appReducer from "./slices/appSlice";
import socket from "../shared/lib/socket";

const rootReducer = combineReducers({
  app: appReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const listenerMiddleware = createListenerMiddleware();
const startAppListening =
  listenerMiddleware.startListening as TypedStartListening<RootState>;

// Reconnect the socket whenever the access token changes (login, refresh,
// logout), so it is always authenticated as the current user.
startAppListening({
  predicate: (action, currentState, previousState) =>
    currentState.app.user?.token !== previousState.app.user?.token,
  effect: (action, { getState }) => {
    const token = getState().app.user?.token;
    socket.auth = token ? { token } : {};
    socket.disconnect();
    socket.connect();
  },
});

// Tests use makeStore to get a store with the same middleware as the app.
export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(listenerMiddleware.middleware),
  });

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
