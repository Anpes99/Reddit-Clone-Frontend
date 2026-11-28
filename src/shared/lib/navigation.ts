import type { NavigateFunction } from "react-router";

// Lets code outside React components (e.g. the axios interceptor) navigate
// through the router. App.js registers the router's navigate function on mount.
let registeredNavigate: NavigateFunction | null = null;

export const registerNavigate = (navigate: NavigateFunction) => {
  registeredNavigate = navigate;
  return () => {
    if (registeredNavigate === navigate) registeredNavigate = null;
  };
};

export const navigateTo = (path: string) => {
  if (registeredNavigate) {
    registeredNavigate(path);
  } else {
    window.location.assign(path);
  }
};
