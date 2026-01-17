import { useApp } from '../hooks/useApp';

const Notification = () => {
  const { notification } = useApp();

  if (!notification) return null;

  const bgColor = notification.type === 'success' ? 'bg-[#00ff88]' :
                  notification.type === 'error' ? 'bg-red-500' : 'bg-[#00d4ff]';

  return (
    <div className="fixed top-20 right-4 z-50 slide-in">
      <div className={`${bgColor} text-[#0a0a1a] px-6 py-3 rounded-xl font-bold shadow-2xl flex items-center gap-3`}>
        <span>{notification.message}</span>
      </div>
    </div>
  );
};

export default Notification;

