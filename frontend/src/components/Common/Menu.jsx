import  { useState, useEffect, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import Categories from "./Categories"
import ItemInfo from "./ItemInfo"
import productService from "../../../services/productService"
import { setProducts,selectProducts } from "../../redux/slices/productsSlice"
//import menu from "../../menuItems";
import "./Menu.css"

//const allCategories = ["All", ...new Set(menu.map((item) => item.category))]

const Menu = () => {
  const dispatch = useDispatch()
  const products = useSelector(selectProducts)
  const [items, setItems] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(()=> {
    const fetchProducts = async () => {
      try {
        const productsFromServer = await productService.getAll()
        dispatch(setProducts(productsFromServer))
        setItems(productsFromServer)
      } catch (error) {
        console.error("Failed to fetch products:", error);
        
      }
    }
    fetchProducts()

  }, [dispatch])

  const allCategories = useMemo(() => {
    return [
      "All", 
      ...new Set(products.map(item => item.category))
    ]
  }, [products])

  const filterItems = (category) => {
    if (category === "All") {
      setItems(products)
      return
    }
    const filteredProducts = products.filter(
      (item) => item.category === category
    )

    setItems(filteredProducts);
  }

  return (
    <div id="menu"  className="menu-container">
      <h2 className="menu-name">Our Menu</h2>
      <Categories categories={allCategories} filterItems={filterItems} />
      <div className="menu-grid">
        {items.map((item) => (
          <div
            key={item.id}
            className="menu-item"
            onClick={() => setSelectedItem(item)}
          >
            <img src={item.image} alt={item.name} className="menu-image" />
            <h4 className="menu-item-name">{item.name}</h4>
          </div>
        ))}
      </div>
      {selectedItem && (
        <ItemInfo item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  )
}

export default Menu



