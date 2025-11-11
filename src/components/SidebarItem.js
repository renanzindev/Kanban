import React from 'react';

const SidebarItem = ({ icon, text, open }) => (
    <li className="flex items-center p-2 hover:bg-gray-200 ">
        <i className={`fa-solid ${icon} text-gray-600`} />
        {open && <span className="ml-2">{text}</span>}
    </li>
);

export default SidebarItem;
