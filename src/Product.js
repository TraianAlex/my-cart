export default function Product({ item, addToCartHandler }) {
  return (
    <li>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <button onClick={() => addToCartHandler(item)}>Add to cart</button>
      <hr />
    </li>
  );
}
