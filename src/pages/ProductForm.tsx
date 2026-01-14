import { useState, useEffect, type FormEvent } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productsApi } from '../services/api';
import type { Product } from '../types';

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Product>({
    name: '',
    description: '',
    price: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit && id) {
      loadProduct(parseInt(id));
    }
  }, [id, isEdit]);

  const loadProduct = async (productId: number) => {
    try {
      const response = await productsApi.getById(productId);
      setFormData(response.data);
    } catch (err: any) {
      setError('Failed to load product');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setError('');
    setLoading(true);

    // Basic validation
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!formData.description || formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      if (isEdit && id) {
        await productsApi.update(parseInt(id), formData);
      } else {
        await productsApi.create(formData);
      }
      navigate('/products');
    } catch (err: any) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors) {
        const errorMap: Record<string, string> = {};
        serverErrors.forEach((error: any) => {
          errorMap[error.field] = error.defaultMessage;
        });
        setErrors(errorMap);
      } else {
        setError(err.response?.data?.message || 'Failed to save product');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stack">
      <div className="spread">
        <h2>{isEdit ? 'Edit Product' : 'New Product'}</h2>
        <Link to="/products" className="btn btn-secondary">
          Back
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="card-body">
          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <span className="help-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
              {errors.description && <span className="help-error">{errors.description}</span>}
            </div>

            <div className="field">
              <label htmlFor="price">Price (€)</label>
              <input
                type="number"
                id="price"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              />
              {errors.price && <span className="help-error">{errors.price}</span>}
            </div>

            <div className="row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </button>
              <Link to="/products" className="btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}