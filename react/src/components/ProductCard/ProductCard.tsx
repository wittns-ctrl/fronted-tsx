import './ProductCard.css';
import type{ Product } from '../../types';

const ProductCard = ({ name, price, description, tags, emoji }: Product) => {
  return (
    <div className="product-card">
      <div className="product-card__img">{emoji}</div>

      <div className="product-card__body">
        <div className="product-card__name">{name}</div>
        <div className="product-card__desc">{description}</div>

        <div className="product-card__price-row">
          <div className="product-card__price">{price}</div>
          <div className="product-card__tags">
            {tags.map((tag) => (
              <span key={tag} className="product-card__tag">{tag}</span>
            ))}
          </div>
        </div>

        <button className="product-card__btn">View Details</button>
      </div>
    </div>
  );
};

export default ProductCard;