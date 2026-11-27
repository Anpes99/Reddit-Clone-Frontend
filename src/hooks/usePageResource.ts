import axios from "axios";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Axios from "../shared/lib/axios";

export type PageResourceStatus = "loading" | "ok" | "notFound" | "error";

type UsePageResourceOptions<T> = {
  onSuccess: (data: T) => void;
};

type ResultState = {
  url: string | null;
  status: Exclude<PageResourceStatus, "loading"> | null;
};

const usePageResource = <T = unknown>(
  url: string,
  { onSuccess }: UsePageResourceOptions<T>,
) => {
  const [result, setResult] = useState<ResultState>({
    url: null,
    status: null,
  });
  const [retryCount, setRetryCount] = useState(0);

  // Keep the latest callback without making it an effect dependency.
  const onSuccessRef = useRef(onSuccess);
  useLayoutEffect(() => {
    onSuccessRef.current = onSuccess;
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      let res;
      try {
        res = await Axios.get<T>(url);
      } catch (e) {
        if (cancelled) return;
        const notFound = axios.isAxiosError(e) && e.response?.status === 404;
        setResult({
          url,
          status: notFound ? "notFound" : "error",
        });
        return;
      }
      if (cancelled) return;
      onSuccessRef.current(res.data);
      setResult({ url, status: "ok" });
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [url, retryCount]);

  const retry = useCallback(() => setRetryCount((c) => c + 1), []);

  const status: PageResourceStatus =
    result.url === url ? result.status : "loading";

  return { status, retry };
};

export default usePageResource;
