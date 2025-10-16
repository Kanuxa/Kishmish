import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Menu } from "lucide-react";
import ScrollToTop from "../ScrollToTop";
import NotificationPopup from "../NotificationPopup";

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50 flex transition-all duration-500 ease-in-out">
      <ScrollToTop />

      {/* Sidebar */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          isSidebarOpen ? "w-64" : "w-0"
        }`}
      >
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(!isSidebarOpen)}
        />
      </div>

      {/* Main content */}
      <div className="flex-grow flex flex-col transition-all duration-500 ease-in-out">
        {/* <Header setIsNotificationOpen={setIsNotificationOpen} /> */}

        <main>{children}</main>
      </div>
      <NotificationPopup
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        title="Notification"
        message="This is a sample notification popup."
      />
    </div>
  );
};

export default Layout;
