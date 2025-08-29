import React, { useState, useRef, useEffect } from "react";
import AccountIcon from "./assets/account-icon.svg";

function AccountMenu() {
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
        <img src={AccountIcon} alt="account" className="w-6 h-6" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
          <button className="w-full text-left px-4 py-2 hover:bg-[#FFF5E6]">
            Profile
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-[#FFF5E6]">
            Account Settings
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-[#FFF5E6]">
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default AccountMenu;
