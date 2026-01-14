import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productsApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import type { Product } from '../types';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      loadProduct(parseInt(id));
    }
  }, [id]);

  const loadProduct = async (productId: number) => {
    try {
      const response = await productsApi.getById(productId);
      setProduct(response.data);
    } catch (err: any) {
      setError('Product not found');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await productsApi.delete(parseInt(id));
      navigate('/products');
    } catch (err: any) {
      setError('Failed to delete product');
    }
  };

  if (loading) {
    return <div className="muted">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="stack">
        <div className="alert alert-error">{error || 'Product not found'}</div>
        <Link to="/products" className="btn btn-secondary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="card-header">{product.name}</div>
        <div className="card-body">
          <p className="muted">{product.description}</p>
          <div className="row spread mt-6">
            <div className="muted">Price</div>
            <div>
              <strong>{product.price.toFixed(2)} €</strong>
            </div>
          </div>
          <div className="mt-8 row">
            <Link to="/products" className="btn btn-secondary">
              Back to Products
            </Link>
            {isAuthenticated && (
              <>
                <Link to={`/products/${id}/edit`} className="btn btn-primary">
                  Edit
                </Link>
                <button onClick={handleDelete} className="btn btn-danger">
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}