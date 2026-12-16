
import {
  PayPalScriptProvider,
  PayPalButtons
} from "@paypal/react-paypal-js";

const PayPalButton = ({ amount, onSuccess, onError }) => {

  return (
    <div className="paypal-container">
      <PayPalScriptProvider
        options={{
          clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
          currency: "EUR",
          intent: "capture",
        }}
      >
        <PayPalButtons
          style={{
            layout: "vertical",
            color: "gold",
            shape: "rect",
            label: "paypal",
            height: 50,
            disableMaxWidth: true,
          }}
          createOrder={(data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value: Number(amount).toFixed(2),
                  },
                },
              ],
            });
          }}
          onApprove={(data, actions) => {
            return actions.order.capture().then((paypalData) => {
              onSuccess(paypalData);
            });
          }}
          onError={onError}
        />
      </PayPalScriptProvider>
    </div>
  );
};

export default PayPalButton;
