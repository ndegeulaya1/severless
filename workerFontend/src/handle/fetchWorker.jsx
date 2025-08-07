import React, { useEffect, useState } from "react";
import "../index.css";

const Fetchworker = () => {
  const [workers, setWorkers] = useState([]);
  const [error, setError] = useState(null);
  const [editingWorker, setEditingWorker] = useState(null);

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const response = await fetch("https://photo-service.ndegeulayabaton.workers.dev/workers");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setWorkers(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchWorkers();
  }, []);

  const handleEditClick = (worker) => {
    setEditingWorker({ ...worker });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingWorker({
      ...editingWorker,
      [name]: value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://photo-service.ndegeulayabaton.workers.dev/workers/${editingWorker.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editingWorker),
        }
      );
      const data = await response.json();
      if (response.ok) {
        alert("Worker updated successfully!");
        const updatedList = workers.map((w) =>
          w.id === editingWorker.id ? editingWorker : w
        );
        setWorkers(updatedList);
        setEditingWorker(null);
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed");
    }
  };

  const handleDelete = async (workerId) => {
    const confirmed = window.confirm("Are you sure you want to delete this worker?");
    if (!confirmed) return;

    try {
      const response = await fetch(`https://photo-service.ndegeulayabaton.workers.dev/workers/${workerId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        alert("Worker deleted.");
     
      } else {
        alert(`Delete failed: ${data.message}`);
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("An error occurred while deleting the worker.");
    }
  };

  if (error) return <p>Error: {error}</p>;

  return (
    <div className="relative max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Phone
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Gender
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Age
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {workers.map((worker) => (
              <tr key={worker.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {worker.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {worker.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {worker.Phone_no}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {worker.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {worker.gender}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {worker.age}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium ">
                  <button
                    className="bg-red-700 text-white px-4 py-2 rounded-lg mr-2"
                    onClick={() => handleEditClick(worker)}
                  >
                    edit
                  </button>
                  <button
                    className="bg-red-700 text-white px-4 py-2 rounded-lg"
                    onClick={() => handleDelete(worker.id)}
                  >
                    delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Inline Edit Form */}
      {editingWorker && (
        <form onSubmit={handleUpdate} className="edit-form fixed top-20 left-[20%] mt-6  bg-blue-200 rounded-xl text-white p-6 shadow-md">
          <h2 className="text-lg font-semibold mb-4">Edit Worker ID: {editingWorker.id}</h2>
          <div className="grid grid-cols-2 gap-4">
            <input 
            
              name="name"
              value={editingWorker.name}
              onChange={handleChange}
              placeholder="Name"
              className=" bg-white text-blue-700 p-2 border rounded"
            />
            <input 
            
              name="Phone_no"
              value={editingWorker.Phone_no}
              onChange={handleChange}
              placeholder="Phone"
              className=" bg-white text-blue-700 p-2 border rounded"
            />
            <input 
            
              name="email"
              value={editingWorker.email}
              onChange={handleChange}
              placeholder="Email"
              className=" bg-white text-blue-700 p-2 border rounded"
            />
            <input 
            
              name="gender"
              value={editingWorker.gender}
              onChange={handleChange}
              placeholder="Gender"
              className=" bg-white text-blue-700 p-2 border rounded"
            />
            <input 
            
              name="age"
              value={editingWorker.age}
              onChange={handleChange}
              placeholder="Age"
              className=" bg-white text-blue-700 p-2 border rounded input"
            />
          </div>
          <div className="mt-4 flex gap-4">
            <button
              type="submit"
              className="bg-blue-700 text-white px-4 py-2 rounded-lg submit-btn"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => setEditingWorker(null)}
              className=" absolute top-0 right-7 px-4 py-2 rounded-lg text-white cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Fetchworker;
