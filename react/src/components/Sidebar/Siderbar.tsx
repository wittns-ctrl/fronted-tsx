import './Sidebar.css';
import {Users,LayoutDashboard,FolderKanban,Bolt,Info} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: <LayoutDashboard /> },
  { label: 'Vendors',   icon: <Users /> },
  { label: 'Products',  icon: <FolderKanban /> },
  { label: 'Settings',  icon: <Bolt /> },
  { label: 'Help',      icon: <Info /> },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">N</div>
        <div className="sidebar__logo-name">NEXUS</div>
      </div>

      <ul className="sidebar__nav">
        {navItems.map((item) => (
          <li
            key={item.label}
            className={`sidebar__nav-item ${item.label === 'Dashboard' ? 'sidebar__nav-item--active' : ''}`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;