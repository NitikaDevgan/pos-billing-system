import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brand, BambooSprig } from '../../../components/Brand/Brand';

export function POSHeader() {
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="pos-header">
      <BambooSprig className="pos-header__bamboo pos-header__bamboo--left" />
      <h1 className="pos-header__title"><Brand /></h1>
      <div className="pos-header__meta">
        <Link className="button button--secondary pos-header__history" to="/admin/orders">History</Link>
        <Link className="pos-header__admin-link" to="/admin">Manage menu</Link>
        <span className="status-pill"><span aria-hidden="true" />Online</span>
        <time dateTime={currentTime.toISOString()}>
          {currentTime.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}
        </time>
      </div>
      <BambooSprig className="pos-header__bamboo pos-header__bamboo--right" />
    </header>
  );
}
