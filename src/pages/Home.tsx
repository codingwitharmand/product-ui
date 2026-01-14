import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="hero">
      <h1>Welcome to Product App</h1>
      <p>
        Manage your products efficiently with our modern and intuitive interface. 
        Browse products, create new ones, and keep track of your inventory all in one place.
      </p>
      <div className="row" style={{ justifyContent: 'center' }}>
        <Link to="/products" className="btn btn-primary">
          View Products
        </Link>
        <Link to="/products/new" className="btn btn-secondary">
          Add New Product
        </Link>
      </div>
    </div>
  );
}