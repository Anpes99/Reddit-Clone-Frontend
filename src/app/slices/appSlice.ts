import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { GlobalNotification } from "../../types/notification";
import type { SubredditDetails } from "../../types/subreddit";
import type { CurrentUser } from "../../types/user";

export type EmailVerificationModalState = {
  email: string;
  username?: string;
  isVisible: boolean;
};

const initialState = {
  user: null as CurrentUser | null,
  headerDropDownVisible: false,
  loginVisible: false,
  signUpVisible: false,
  currentSubreddit: null as SubredditDetails | null,
  navigationDrawerVisible: false,
  navigationDrawerOpenedFromHeader: false,
  globalNotifications: [] as GlobalNotification[],
  emailVerificationModal: {
    email: "",
    isVisible: false,
  } as EmailVerificationModalState,
  forgottenPasswordModalVisible: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<CurrentUser | null>) => {
      state.user = action.payload;
    },
    setHeaderDropDownVisible: (state, action: PayloadAction<boolean>) => {
      state.headerDropDownVisible = action.payload;
    },
    setLoginVisible: (state, action: PayloadAction<boolean>) => {
      state.loginVisible = action.payload;
    },
    setSignUpVisible: (state, action: PayloadAction<boolean>) => {
      state.signUpVisible = action.payload;
    },
    setEmailVerificationModal: (
      state,
      action: PayloadAction<EmailVerificationModalState>,
    ) => {
      state.emailVerificationModal = action.payload;
    },
    setCurrentSubreddit: (
      state,
      action: PayloadAction<SubredditDetails | null>,
    ) => {
      state.currentSubreddit = action.payload;
    },
    setNavigationDrawerVisible: (state, action: PayloadAction<boolean>) => {
      state.navigationDrawerVisible = action.payload;
    },
    setNavigationDrawerOpenedFromHeader: (
      state,
      action: PayloadAction<boolean>,
    ) => {
      state.navigationDrawerOpenedFromHeader = action.payload;
    },
    addGlobalNotification: (
      state,
      action: PayloadAction<Omit<GlobalNotification, "id">>,
    ) => {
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
    removeGlobalNotification: (
      state,
      action: PayloadAction<{ id: string }>,
    ) => {
      state.globalNotifications = state.globalNotifications.filter(
        (notification) => notification.id !== action.payload.id,
      );
    },
    setForgottenPasswordModalVisible: (
      state,
      action: PayloadAction<boolean>,
    ) => {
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
