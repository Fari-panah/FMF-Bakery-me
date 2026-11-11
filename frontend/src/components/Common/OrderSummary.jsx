import "./OrderSummary.css";

const OrderSummary = () => {
  const cartItems = [
    {
      id: 1,
      name: "Croissant",
      quantity: 2,
      price: 4.50,
      image: "/images/croissant.jpg"
    },
    {
      id: 2,
      name: "Chocolate Cake",
      quantity: 1,
      price: 12.00,
      image: "/images/cake.jpg"
    }
  ];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="order-summary">
      <h2>Order Summary</h2>

      {cartItems.map((item) => (
        <div key={item.id} className="order-item">
          <img src={item.image} alt={item.name} />

          <div>
            <h4>{item.name}</h4>
            <p>Qty: {item.quantity}</p>
          </div>

          <span>
            € {(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      ))}

      <hr />

      <div className="summary-row">
        <span>Subtotal</span>
        <span>€ {subtotal.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span>FREE</span>
      </div>

      <div className="summary-row total">
        <span>Total</span>
        <span>€ {subtotal.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default OrderSummary;