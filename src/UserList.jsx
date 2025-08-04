import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
      });
  }, []);

return (
  <div className="min-h-screen bg-gray-100 py-10 px-4">
    <div className="max-w-2xl mx-auto bg-white rounded shadow p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">User List</h1>
      <ul className="space-y-4">
        {listOfUser.map(user => (
          <li
            key={user.id}
            className="border p-4 rounded hover:bg-blue-50 transition"
          >
            <p className="text-lg font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-600">{user.phone}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
}; 
export default UserList;