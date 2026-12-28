export default function CartItem({ item }) {
  return (
    <li className='cart-item'>
      <h3>
        {item.name} ({item.quantity})
      </h3>
    </li>
  );
}
