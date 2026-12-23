import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { storeInfo } from '../../../config/store';

export function POSHeader() {
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="pos-header">
      <div>
        <p className="pos-header__eyebrow">Counter workspace</p>
        <h1>{storeInfo.name}</h1>
      </div>
      <div className="pos-header__meta">
        <Link className="pos-header__admin-link" to="/admin">Manage menu</Link>
        <span className="status-pill"><span aria-hidden="true" />Online</span>
        <time dateTime={currentTime.toISOString()}>
          {currentTime.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}
        </time>
      </div>
    </header>
  );
}
