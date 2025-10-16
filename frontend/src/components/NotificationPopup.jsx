import { useEffect } from "react";
import { useUser } from "../contexts/UserContext";

const NotificationPopup = ({ isOpen, onClose }) => {
  const { userData } = useUser();
  const notifications = userData?.notifications || [];

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Popup box */}
      <div className="relative bg-white rounded-2xl shadow-lg max-w-md w-[95%] md:w-[90%] mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 text-center">
          Notifications
        </h2>

        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center">
            No notifications at the moment
          </p>
        ) : (
          <ul className="space-y-4 max-h-10/12 overflow-y-auto">
            {notifications.map((n, idx) => (
              <li
                key={idx}
                className="border border-gray-200 rounded-lg p-4 flex flex-col gap-3"
              >
                <p className="text-gray-800">{n.text}</p>
                <button
                  onClick={n.onClick}
                  className="self-end px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  {n.buttonText || "OK"}
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Close button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPopup;
