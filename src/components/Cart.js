import { useDispatch, useSelector } from "react-redux";
import MenuItemList from "./MenuItemList";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);

  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="flex items-center flex-col m-4 p-4">
      <h1 className="text-2xl font-bold p-4 bg-blue-200 rounded-lg">Cart</h1>
      <div>
        <button
          onClick={handleClearCart}
          className="m-2 p-2 bg-black text-white rounded-lg"
        >
          Clear
        </button>
        {cartItems.length === 0 && <h1>cart is empty!</h1>}
        <MenuItemList menuItems={cartItems} />
      </div>
    </div>
  );
};

export default Cart;
