// import fruit from "../assets/images.jpg";
// import promo from "../assets/images (1).jpg"
import "../styles/shop.css";
import products from "../product.json"
const Shop = () => {
  // const products = [
  //   {
  //     id: 1,
  //     name: "fresh apples",
  //     category: "fruits",
  //     price: 120,
  //     stock: 20,
  //     image: fruit,
  //   },

  //   {
  //     id: 2,
  //     name: "fresh apples",
  //     category: "fruits",
  //     price: 120,
  //     stock: 20,
  //     image: fruit,
  //   },

  //   {
  //     id: 3,
  //     name: "fresh apples",
  //     category: "fruits",
  //     price: 120,
  //     stock: 20,
  //     image: fruit,
  //   },

  //   {
  //     id: 4,
  //     name: "fresh apples",
  //     category: "fruits",
  //     price: 120,
  //     stock: 20,
  //     image: fruit,
  //   },

  //   {
  //     id: 5,
  //     name: "fresh apples",
  //     category: "fruits",
  //     price: 120,
  //     stock: 20,
  //     image: fruit,
  //   },

  //   {
  //     id: 6,
  //     name: "fresh apples",
  //     category: "fruits",
  //     price: 120,
  //     stock: 20,
  //     image: fruit,
  //   },
  // ];
  return (
    <div className="shop-page">
      <h1>FRESH GROCIRES, DELIVERED FAST</h1>
      <p>discover fresh products for your daily needs</p>
      <div className="shop-toolbar">
        <section className="categories">
          <h2>categories</h2>
          <div className="category-list">
            <button>All</button>
            <button>Fruits</button>
            <button>Vegetables</button>
            <button>Dairy</button>
            <button>Bakery</button>
            <button>Beverages</button>
          </div>
        </section>

        <section className="products-section">
          <div className="product-heading">
            <h2>All Products</h2>
            <select>
              
              <option>price:Low to high</option>
              <option>price:high to low</option>
            </select>
          </div>
        </section>
      </div>

      <div className="product-grid">
        {products.map((prod) => (
          <div className="product-card" key={prod.id}>
            {/* <img src={fruit} alt={prod.name} /> */}
            <img src={require(`../assets/${prod.image}`)} alt={prod.name} />

            <h3>{prod.name}</h3>
            <p>{prod.category}</p>
            <h4>{prod.price}</h4>

            <p>
              {products.stock > 0
                ? `${prod.stock} items avaible`
                : "out of stock"}
            </p>
            <button disabled={prod.stock === 0}>
              {prod.stock > 0 ? "add to cart" : "out of stock"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Shop;
