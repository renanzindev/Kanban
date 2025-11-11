
import React from 'react';
import avatarPerfil from '../assets/perfil.jpeg'; 

const KanbanCard = ({ priority, title }) => {
  return (
    <div
      className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition-transform transform hover:scale-105 duration-300"
    >
      <span className="text-sm font-semibold text-pink-500">{priority}</span>
      <h3 className="mt-2 text-gray-800 font-bold">{title}</h3>
      <div className="mt-3 flex justify-between items-center text-gray-500">
        <i className="fa-solid fa-comment"></i>
        <i className="fa-solid fa-pen"></i>
        <img
          src={avatarPerfil}
          alt="User Avatar"
          className="w-6 h-6 rounded-full"
        />
      </div>
    </div>
  );
};

export default KanbanCard;
