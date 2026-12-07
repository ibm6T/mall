// import { useDispatch, useSelector } from "react-redux";
// import { Navigate, createSearchParams, useNavigate } from "react-router-dom";
// import { loginPostAsync, logout } from "../slices/loginSlice";
import { Navigate, createSearchParams, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { loginPost } from "../api/memberApi";
import { removeCookie, setCookie } from "../util/cookieUtil";
import useSigninStore from "../stores/signinStore";
import useCartStore from "../stores/cartStore";

const useCustomLogin = () => {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  // Recoil: useRecoilState / useResetRecoilState  →  Zustand 선택자
  const loginState = useSigninStore((state) => state.loginState); //-------로그인 상태
  const setLoginState = useSigninStore((state) => state.setLoginState);
  const resetLoginState = useSigninStore((state) => state.resetLoginState);
  const resetCart = useCartStore((state) => state.resetCart); //장바구니 비우기

  const exceptionHandle = (ex) => {
    console.log("Exception------------------------");

    console.log(ex);

    const errorMsg = ex.response.data.error;

    const errorStr = createSearchParams({ error: errorMsg }).toString();

    if (errorMsg === "REQUIRE_LOGIN") {
      alert("로그인 해야만 합니다.");
      navigate({ pathname: "/member/login", search: errorStr });

      return;
    }

    if (ex.response.data.error === "ERROR_ACCESSDENIED") {
      alert("해당 메뉴를 사용할 수 있는 권한이 없습니다.");
      navigate({ pathname: "/member/login", search: errorStr });
      return;
    }
  };

  const isLogin = loginState.email ? true : false; //----------로그인 여부

  const doLogin = async (loginParam) => {
    //----------로그인 함수

    const result = await loginPost(loginParam);

    console.log(result);

    // 로그인 실패({error: ...})일 때는 쿠키/상태를 저장하지 않는다
    if (!result.error) {
      saveAsCookie(result);
    }

    return result;
  };

  const saveAsCookie = (data) => {
    //-------- 쿠키 저장 + 로그인 상태 반영 (카카오 로그인에서도 사용)

    setCookie("member", JSON.stringify(data), 1); //1일

    setLoginState(data);
  };

  const doLogout = () => {
    //---------------로그아웃 함수

    removeCookie("member");

    resetLoginState();

    resetCart(); //장바구니 상태 비우기

    queryClient.removeQueries({ queryKey: ["cart"] }); //react-query 캐시도 삭제(다음 로그인 사용자에게 노출 방지)
  };

  const moveToPath = (path) => {
    //----------------페이지 이동
    navigate({ pathname: path }, { replace: true });
  };

  const moveToLogin = () => {
    //----------------------로그인 페이지로 이동
    navigate({ pathname: "/member/login" }, { replace: true });
  };

  const moveToLoginReturn = () => {
    //----------------------로그인 페이지로 이동 컴포넌트
    return <Navigate replace to="/member/login" />;
  };

  return {
    loginState,
    isLogin,
    doLogin,
    doLogout,
    saveAsCookie,
    moveToPath,
    moveToLogin,
    moveToLoginReturn,
    exceptionHandle,
  };
};

export default useCustomLogin;
