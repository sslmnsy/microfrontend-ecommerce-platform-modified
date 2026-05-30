import React, { useState, useEffect } from 'react';
import { notification$ } from '@microfrontend-ecommerce/shared';

const ToastNotification: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const subscription = notification$.subscribe((notif) => {
      setNotifications((prev) => [...prev, notif]);
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== notif.id));
      }, 3000);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 9999 }}>
      {notifications.map((notif) => (
        <div
          key={notif.id}
          style={{
            background: notif.type === 'success' ? '#4caf50' : '#f44336',
            color: 'white',
            padding: '12px 20px',
            marginBottom: '10px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            fontSize: '14px',
          }}
        >
          ✓ {notif.message}
        </div>
      ))}
    </div>
  );
};

export default ToastNotification;