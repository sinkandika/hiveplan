import React, { useState, useRef, useEffect } from "react";
import NotificationIcon from "./assets/notification-icon.svg";

function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  // Close menu if clicked outside
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      {/* Account Icon */}
      <button onClick={() => setOpen(!open)}>
        <img src={NotificationIcon} alt="account" className="w-6 h-6" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
            <span className="w-full text-left px-4 py-2">No new notification</span>
        </div>
      )}
    </div>
  );
}

export default NotificationMenu;
