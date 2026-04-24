import './Topbar.css';

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar__title">Marketplace Overview</div>

      <div className="topbar__right">
        <input
          className="topbar__search"
          placeholder="🔍 Search"
          readOnly
        />

        <div className="topbar__avatar-wrap">
          <div className="topbar__avatar-info">
            <div className="topbar__avatar-name">Calm Chaos</div>
            <div className="topbar__avatar-role">Root Admin</div>
          </div>
          <div className="topbar__avatar-circle">CC</div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;