import './Vendor.css';
import type{ Vendor } from '../../types';

const vendors: Vendor[] = [
  { name: 'TechNova',     category: 'Electronics', status: 'Active',   action: 'Manage'  },
  { name: 'EcoFlow',      category: 'Energy',      status: 'Pending',  action: 'Details' },
  { name: 'CamxPlattons', category: 'Electronics', status: 'Inactive', action: 'Details' },
];

const statusClass: Record<Vendor['status'], string> = {
  Active:   'badge--active',
  Pending:  'badge--pending',
  Inactive: 'badge--inactive',
};

const VendorTable = () => {
  return (
    <div className="vendor-table">
      <div className="vendor-table__head">
        <div>Vendor</div>
        <div>Category</div>
        <div>Status</div>
        <div style={{ textAlign: 'right' }}>Actions</div>
      </div>

      {vendors.map((vendor) => (
        <div key={vendor.name} className="vendor-table__row">
          <div>{vendor.name}</div>
          <div className="vendor-table__category">{vendor.category}</div>
          <div>
            <span className={`badge ${statusClass[vendor.status]}`}>
              {vendor.status}
            </span>
          </div>
          <div className="vendor-table__actions">
            <button
              className={`action-btn ${vendor.action === 'Manage' ? 'action-btn--green' : 'action-btn--blue'}`}
            >
              {vendor.action}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VendorTable;