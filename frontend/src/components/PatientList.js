import React, { useState, useEffect } from 'react';
import PatientForm from './PatientForm';
import API from '../api';

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [editingPatient, setEditingPatient] = useState(null);
  const [search, setSearch] = useState('');

  const fetchPatients = async () => {
    try {
      const res = await API.get(`/patients?q=${search}`);
      setPatients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchPatients(); }, [search]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      try {
        await API.delete(`/patients/${id}`);
        fetchPatients();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <PatientForm
        fetchPatients={fetchPatients}
        editingPatient={editingPatient}
        setEditingPatient={setEditingPatient}
      />

      <input
        className="search-box"
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Telephone</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.full_name}</td>
              <td>{p.email}</td>
              <td>{p.telephone}</td>
              <td>{p.gender}</td>
              <td>
                <button className="edit" onClick={() => setEditingPatient(p)}>Edit</button>{' '}
                <button className="delete" onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientList;
