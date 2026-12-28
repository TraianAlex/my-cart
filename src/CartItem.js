import { Component } from 'react';

export default class CartItem extends Component {
  render() {
    return <li className="cart-item">
      <h3>{this.props.item.name} ({this.props.item.quantity})</h3>
    </li>;
  }
}
