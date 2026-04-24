import './index.css';
import './App.css';

import Sidebar     from "./components/Sidebar/Siderbar";   // note: your folder is "Siderbar" (typo from your original)
import Topbar      from "./components/Navbar/Navbar";        // if you kept the Navbar component
import StatCard    from "./components/StatCard/StartCard";   // your file is StartCard.tsx
import VendorTable from "./components/Vendor/Vendor";        // your folder is Vendor
import ProductCard from "./components/ProductCard/ProductCard";

import type{ StatCardProps, Product } from './types';

const statCards: StatCardProps[] = [
  { title: 'Total Revenue',  value: '$54,200', color: '#00e676', colorLabel: '#00E676' },
  { title: 'Active Vendors', value: '48',      color: '#297fff', colorLabel: '#297FFF' },
  { title: 'Pending Orders', value: '12',      color: '#ff9100', colorLabel: '#FF9100' },
];

const products: Product[] = [
  { name: 'Technology O3', price: '$35.00', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', tags: ['Inoine', 'Tech'], emoji: '' },
  { name: 'Lanintop',      price: '$25.00', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', tags: ['Tech', 'Tech'],   emoji: '' },
  { name: 'Product Store', price: '$25.00', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', tags: ['Tech', 'Tech'],   emoji: '' },
];

const App = () => {
  return (
    <div className="app">
      <Sidebar />

      <div className="app__main">
        <Topbar />

        <div className="app__content">

          <div>
            <div className="section__label">Stat Grid</div>
            <div className="stat-grid">
              {statCards.map((card) => (
                <StatCard key={card.title} {...card} />
              ))}
            </div>
          </div>

          <div>
            <div className="section__label">Vendor List</div>
            <VendorTable />
          </div>

          <div>
            <div className="section__label">Featured Products</div>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product.name} {...product} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;