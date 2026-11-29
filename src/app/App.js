import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router";
import { registerNavigate } from "../shared/lib/navigation";
import { useAppDispatch, useAppSelector } from "./hooks";
import HomePage from "../pages/HomePage/HomePage";
import PostPage from "../pages/Postpage/PostPage";
import { useEffect, useRef, useState } from "react";
import {
  addGlobalNotification,
  removeGlobalNotification,
  setCurrentSubreddit,
  setUser,
} from "./slices/appSlice";
import SubmitNewPostPage from "../pages/SubmitNewPostPage/SubmitNewPostPage";
import SubredditPage from "../pages/SubredditPage/SubredditPage";
import UserPage from "../pages/UserPage/UserPage";
import SearchPage from "../pages/SearchPage/SearchPage";
import Header from "../components/Navigation/Header/Header";
import NavigationDrawer from "../components/Navigation/NavigationDrawer/NavigationDrawer";
import Axios from "../shared/lib/axios";
import VerifyEmailPage from "../pages/VerifyEmailPage/VerifyEmailPage";
import ResetPasswordPage from "../pages/resetPassword/ResetPasswordPage";
import { getNotificationSeverity } from "../constants/notification";
import NotFound from "../components/Shared/NotFound";
import { Alert, AlertTitle } from "@mui/material";
import LoginModal from "../components/Forms/Login/LoginModal";
import SignUpModal from "../components/Forms/SignUp/SignUpModal";
import EmailVerificationModal from "../components/Forms/EmailVerification/EmailVerificationModal";
import ForgottenPasswordModal from "../components/Forms/ForgottenPassword/ForgottenPasswordModal";

const GlobalNotifications = () => {
  const dispatch = useAppDispatch();
  const globalNotifications = useAppSelector(
    (state) => state.app.globalNotifications,
  );

  if (!globalNotifications.length) return null;

  return (
    <div className="fixed right-4 top-[calc(var(--header-height)+12px)] z-[2000] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3">
      {globalNotifications.map((notification) => (
        <Alert
          key={notification.id}
          onClose={() => {
            dispatch(removeGlobalNotification({ id: notification.id }));
          }}
          severity={notification.type}
          variant="filled"
          className="mt-3"
        >
          {notification.title ? (
            <AlertTitle>{notification.title}</AlertTitle>
          ) : (
            notification.type === "error" && (
              <AlertTitle>Something went wrong</AlertTitle>
            )
          )}
          {notification.message}
        </Alert>
      ))}
    </div>
  );
};

const AuthModals = () => (
  <>
    <LoginModal />
    <SignUpModal />
    <EmailVerificationModal />
    <ForgottenPasswordModal />
  </>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const ClearSubredditOutsideSubredditPages = () => {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const isSubredditRoute = pathname.startsWith("/r/");

  useEffect(() => {
    if (!isSubredditRoute) dispatch(setCurrentSubreddit(null));
  }, [isSubredditRoute, dispatch]);

  return null;
};

const RegisterRouterNavigate = () => {
  const navigate = useNavigate();

  useEffect(() => registerNavigate(navigate), [navigate]);

  return null;
};

const App = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.app.user);

  const [authInitialized, setAuthInitialized] = useState(false);

  const refreshLoadingRef = useRef();

  useEffect(() => {
    const runUseEffectFunction = async () => {
      if (refreshLoadingRef.current) return;
      if (user) return;
      refreshLoadingRef.current = true;
      try {
        const result = await Axios.post("/api/auth/refresh");
        const { accessToken } = result.data;

        const userResult = await Axios.get("/api/loggedInUser", {
          headers: { Authorization: `bearer ${accessToken}` },
        });

        if (userResult.data) {
          dispatch(setUser({ ...userResult.data, token: accessToken }));

          if (userResult.data.notifications?.length) {
            userResult.data.notifications.forEach((notification) => {
              dispatch(
                addGlobalNotification({
                  type: getNotificationSeverity(notification.type),
                  title: notification.title,
                  message: notification.message,
                  isServerNotification: true,
                }),
              );
              Axios.patch(
                `/api/notifications/${notification.id}/confirm-delivery`,
              ).catch(() => {});
            });
          }
        }
      } catch (e) {
        // If refresh or user fetch failed, continue as a logged-out visitor.
      } finally {
        refreshLoadingRef.current = false;
        setAuthInitialized(true);
      }
    };

    runUseEffectFunction();
  }, [user, dispatch]);
  return (
    <div className=" bg-gray-200">
      <Router>
        <RegisterRouterNavigate />
        <ScrollToTop />
        <ClearSubredditOutsideSubredditPages />
        <GlobalNotifications />
        <AuthModals />

        <Header />

        <div className="w-full h-[var(--header-height)] hidden lg:block"></div>
        {authInitialized && (
          <div
            style={{
              position: "relative",
              display: "grid",
              alignItems: "start",
            }}
            className="grid-cols-[0_minmax(0,1fr)] xl:grid-cols-[1fr_auto_1fr]"
          >
            <NavigationDrawer />

            <div
              style={{ justifySelf: "center" }}
              className="col-start-2 min-w-0 w-full"
            >
              <Routes>
                <Route
                  path="/r/:subredditName/submit"
                  element={<SubmitNewPostPage />}
                />
                <Route
                  path="/r/:subredditName/comments/:postId/:postTitle"
                  element={<PostPage />}
                />
                <Route
                  path="/r/:subredditName/top"
                  element={<SubredditPage orderType={"top"} />}
                />
                <Route path="/r/:subredditName" element={<SubredditPage />} />
                <Route path="/top" element={<HomePage orderType={"top"} />} />
                <Route path="/user/:username" element={<UserPage />} />
                <Route path="/search/" element={<SearchPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        )}
      </Router>
    </div>
  );
};

export default App;
