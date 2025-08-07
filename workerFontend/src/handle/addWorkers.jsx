import React, { useState } from "react";

const AddWorker = () => {
  const [formData, setFormData] = useState({
    name: "",
  phone_no: "",
    email: "",
    gender: "",
    age: "",
  });

  const [showForm, setShowForm] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      Phone_no: String(formData.phone_no),

      age: Number(formData.age),
      user_id: 1,
      worker_id: 2,
    };

    try {
      const response = await fetch("https://photo-service.ndegeulayabaton.workers.dev/workers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to add worker");

      const data = await response.json();
      console.log("Worker added:", data);
      alert("Worker added successfully!");

      setFormData({
        name: "",
      
        phone_no: "",
        email: "",
        gender: "",
        age: "",
      });

      setShowForm(false); 
    } catch (err) {
      console.error("Error adding worker:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="relative mt-10">
      {!showForm ? (
        <div className="flex justify-between max-w-[75rem] mx-auto">
             <h1>workers list</h1>
        <button className="bg-blue-700 px-6 py-3 rounded-lg  text-white" onClick={() => setShowForm(true)}>Add Worker</button>
       
        </div>
      ) : (
        <div>
          
          <form onSubmit={handleSubmit} className="rounded-xl edit-form fixed z-30 top-[3%] right-[40%] mt-30 flex flex-col px-15 py-12 bg-blue-200 gap-4">
            <input
              name="name"
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required className="p-2 bg-white rounded-lg"
            />
      
            <input
              name="phone_no"
              type="text"
              placeholder="Phone Number"
              value={formData.phone_no}
              onChange={handleChange}
              required className="p-2 bg-white rounded-lg"
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required className="p-2 bg-white rounded-lg"
            />
            <input
              name="gender"
              type="text"
              placeholder="Gender(male or female)"
              value={formData.gender}
              onChange={handleChange}
              required className="p-2 bg-white rounded-lg"
            />
            <input
              name="age"
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required className="p-2 bg-white rounded-lg"
            />

            <div className="flex gap-5 items-center">
            <button className="bg-blue-800 cursor-pointer t px-6 py-3 rounded-lg text-white" type="submit">add workerr</button>
            <button className="cursor-pointer absolute top-0 right-2 py-2 rounded-lg text-white" type="button" onClick={() => setShowForm(false)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg>

            </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AddWorker;
