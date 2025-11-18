import React, { useState, useEffect } from 'react';
import API from '../api';

function PatientForm({ fetchPatients, editingPatient, setEditingPatient }) {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    telephone: '',
    gender: 'Male',
    address: '',
    nic_passport: ''
  });

  const [errors, setErrors] = useState({}); 

  useEffect(() => {
    if (editingPatient) setForm(editingPatient);
  }, [editingPatient]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.full_name.trim()) newErrors.full_name = 'Full name is required';

    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email format';

    if (!form.telephone.trim()) newErrors.telephone = 'Telephone is required';
    else if (!/^\d{10}$/.test(form.telephone)) newErrors.telephone = 'Telephone must be exactly 10 digits';

    if (!form.gender) newErrors.gender = 'Gender is required';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; 
    }

    try {
      if (editingPatient) {
        await API.put(`/patients/${editingPatient.id}`, form);
      } else {
        await API.post('/patients', form);
      }

      setForm({
        full_name: '',
        email: '',
        telephone: '',
        gender: 'Male',
        address: '',
        nic_passport: ''
      });
      setErrors({});
      setEditingPatient(null);
      fetchPatients();
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
      console.error(err);
    }
  };

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          value={form.full_name}
          onChange={handleChange}
        />
        {errors.full_name && <span className="error">{errors.full_name}</span>}
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <input
          type="text"
          name="telephone"
          placeholder="Telephone"
          value={form.telephone}
          onChange={handleChange}
        />
        {errors.telephone && <span className="error">{errors.telephone}</span>}
      </div>

      <div>
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        {errors.gender && <span className="error">{errors.gender}</span>}
      </div>

      <div>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
      </div>

      <div>
        <input
          type="text"
          name="nic_passport"
          placeholder="NIC / Passport"
          value={form.nic_passport}
          onChange={handleChange}
        />
      </div>

      <button type="submit">{editingPatient ? 'Update' : 'Add'} Patient</button>

      <style jsx>{`
        .error {
          color: red;
          font-size: 0.85rem;
          display: block;
          margin-top: 4px;
        }
        .patient-form div {
          margin-bottom: 10px;
        }
        .patient-form input, .patient-form select {
          padding: 6px;
          width: 100%;
          box-sizing: border-box;
        }
        .patient-form button {
          padding: 8px 16px;
          background-color: #4CAF50;
          color: white;
          border: none;
          cursor: pointer;
        }
        .patient-form button:hover {
          background-color: #45a049;
        }
      `}</style>
    </form>
  );
}

export default PatientForm;
