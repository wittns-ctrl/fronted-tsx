import './StatCard.css';
import type{ StatCardProps } from '../../types';

const StatCard = ({ title, value, color, colorLabel }: StatCardProps) => {
  return (
    <div className="stat-card" style={{ borderColor: color }}>
      <div className="stat-card__header">
        <div className="stat-card__title">{title}</div>
        <div className="stat-card__trend" style={{ color }}>Trend ↗</div>
      </div>

      <div className="stat-card__sublabel">Value</div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__color-tag" style={{ color }}>Color: {colorLabel}</div>
    </div>
  );
};

export default StatCard;