import { useDispatch, useSelector } from "react-redux";

import { removeFromCart } from "../store/Slices/CartSlice";

function Cart() {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  return (
    <div>

      <h1>Cart Page</h1>

      {
        cartItems.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid black",
              margin: "20px",
              padding: "20px",
            }}
          >

            <h3>{item.title}</h3>

            <button
              onClick={() =>
                dispatch(removeFromCart(item.id))
              }
            >
              Remove
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default Cart;