import { useDispatch } from "react-redux"
import { addToCart } from "../../redux/slices/cartSlice"
import "./ItemInfo.css"
const ItemInfo = ({ item, onClose }) => {
   const dispatch = useDispatch()

   const handleAddToCart = () => {
    dispatch(addToCart(item))
  }
  return (
    <div className="item-info-overlay">
      <div className="item-info">
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
        <img src={item.image} alt={item.name} className="item-info-image" />
        <h3 className="item-info-name">{item.name}</h3>
        <p className="item-info-description">{item.description}</p>
        <p className="item-info-price">${item.price.toFixed(2)}</p>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ItemInfo
