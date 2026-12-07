import { create } from "zustand";
import { getCookie } from "../util/cookieUtil";

// Recoil: atoms/signinState.js  →  Zustand: stores/signinStore.js

const initState = {
  email: "",
  nickname: "",
  social: false,
  accessToken: "",
  refreshToken: "",
};

// 새로고침해도 로그인이 풀리지 않도록 쿠키에서 초기값을 읽는다
const loadMemberCookie = () => {
  const memberInfo = getCookie("member");

  // 닉네임 처리 (쿠키에 URL 인코딩되어 저장된 한글 복원)
  if (memberInfo && memberInfo.nickname) {
    memberInfo.nickname = decodeURIComponent(memberInfo.nickname);
  }

  return memberInfo;
};

const useSigninStore = create((set) => ({
  loginState: loadMemberCookie() || initState,

  // useRecoilState 의 set 함수에 해당
  setLoginState: (data) => set({ loginState: data }),

  // useResetRecoilState 에 해당
  resetLoginState: () => set({ loginState: { ...initState } }),
}));

export default useSigninStore;
