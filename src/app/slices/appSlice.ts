import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { GlobalNotification } from "../../types/notification";
import type { CurrentUser } from "../../types/user";

const initialState = {
  user: null as CurrentUser | null,
  headerDropDownVisible: false,
  loginVisible: false,
  signUpVisible: false,
  currentSubreddit: null,
  navigationDrawerVisible: false,
  navigationDrawerOpenedFromHeader: false,
  globalNotifications: [] as GlobalNotification[],
  emailVerificationModal: { email: "anpesipp99@gmail.com", isVisible: false },
  forgottenPasswordModalVisible: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<CurrentUser | null>) => {
      state.user = action.payload;
    },
    setHeaderDropDownVisible: (state, action) => {
      state.headerDropDownVisible = action.payload;
    },
    setLoginVisible: (state, action) => {
      state.loginVisible = action.payload;
    },
    setSignUpVisible: (state, action) => {
      state.signUpVisible = action.payload;
    },
    setEmailVerificationModal: (state, action) => {
      state.emailVerificationModal = action.payload;
    },
    setCurrentSubreddit: (state, action) => {
      state.currentSubreddit = action.payload;
    },
    setNavigationDrawerVisible: (state, action) => {
      state.navigationDrawerVisible = action.payload;
    },
    setNavigationDrawerOpenedFromHeader: (state, action) => {
      state.navigationDrawerOpenedFromHeader = action.payload;
    },
    addGlobalNotification: (state, action) => {
      if (
        state.globalNotifications.find(
          (notification) =>
            notification.message === action.payload.message &&
            notification.title === action.payload.title,
        ) &&
        !action.payload.isServerNotification
      ) {
        return;
      }
      if (state.globalNotifications.length >= 10) {
        state.globalNotifications.shift();
      }
      state.globalNotifications.push({ ...action.payload, id: nanoid() });
    },
    removeGlobalNotification: (state, action) => {
      state.globalNotifications = state.globalNotifications.filter(
        (notification) => notification.id !== action.payload.id,
      );
    },
    setForgottenPasswordModalVisible: (state, action) => {
      state.forgottenPasswordModalVisible = action.payload;
    },
  },
});

export const {
  setUser,
  setHeaderDropDownVisible,
  setLoginVisible,
  setSignUpVisible,
  setCurrentSubreddit,
  setNavigationDrawerVisible,
  setNavigationDrawerOpenedFromHeader,
  addGlobalNotification,
  removeGlobalNotification,
  setEmailVerificationModal,
  setForgottenPasswordModalVisible,
} = appSlice.actions;

export default appSlice.reducer;
