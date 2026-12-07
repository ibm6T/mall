import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCartItems, postChangeCart } from "../api/cartApi";
import useCartStore from "../stores/cartStore";
import useSigninStore from "../stores/signinStore";

const useCustomCart = () => {
  // useRecoilState(cartState) → Zustand 선택자
  const cartItems = useCartStore((state) => state.cartItems);
  const setCartItems = useCartStore((state) => state.setCartItems);

  const email = useSigninStore((state) => state.loginState.email);

  const queryClient = useQueryClient();

  // 서버에 장바구니 변경(추가/수량 변경/삭제)을 요청하고, 결과 목록으로 상태를 교체
  const changeMutation = useMutation({
    mutationFn: (param) => postChangeCart(param),
    onSuccess: (result) => {
      setCartItems(result);
      queryClient.setQueryData(["cart"], result);
    },
  });

  // 로그인한 경우에만 서버에서 장바구니 조회 (1시간 staleTime)
  const query = useQuery({
    queryKey: ["cart"],
    queryFn: getCartItems,
    staleTime: 1000 * 60 * 60,
    enabled: !!email,
  });

  useEffect(() => {
    if (query.isSuccess && Array.isArray(query.data)) {
      setCartItems(query.data);
    }
  }, [query.isSuccess, query.data, setCartItems]);

  const changeCart = (param) => {
    changeMutation.mutate(param);
  };

  return { cartItems, changeCart };
};

export default useCustomCart;
