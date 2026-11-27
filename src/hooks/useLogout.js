import { useAppDispatch } from "../app/hooks";
import { useNavigate } from "react-router";
import Axios from "../shared/lib/axios";
import { addGlobalNotification, setUser } from "../app/slices/appSlice";

const useLogout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await Axios.post("/api/auth/logout");

      dispatch(setUser(null));

      navigate("/");
    } catch (e) {
      dispatch(
        addGlobalNotification({
          message: "Couldn't log you out",
          type: "error",
        }),
      );
    }
  };

  return [logout];
};

export default useLogout;
