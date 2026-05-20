import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/api/students` : 'http://localhost:8080/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(API_URL);
    setStudents(res.data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === 'name' ? value.charAt(0).toUpperCase() + value.slice(1) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`${API_URL}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ name: '', email: '', phone: '', course: '' });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setForm({ name: student.name, email: student.email, phone: student.phone, course: student.course });
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchStudents();
  };

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>Student Management System</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <h3>{editId ? 'Edit Student' : 'Add New Student'}</h3>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required style={inputStyle} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required style={inputStyle} />
        <input name="phone" type="tel" placeholder="Phone (10 digits)" value={form.phone} onChange={handleChange} required pattern="[0-9]{10}" maxLength="10" style={inputStyle} />
        <select name="course" value={form.course} onChange={handleChange} required style={inputStyle}>
          <option value="">Select Course</option>
          <option value="Computer Engineering">Computer Engineering</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
          <option value="Civil Engineering">Civil Engineering</option>
          <option value="Electronics Engineering">Electronics Engineering</option>
        </select>
        <button type="submit" style={btnStyle('#4CAF50')}>{editId ? 'Update' : 'Add Student'}</button>
        {editId && <button onClick={() => { setEditId(null); setForm({ name: '', email: '', phone: '', course: '' }); }} style={btnStyle('#999')}>Cancel</button>}
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#333', color: 'white' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Phone</th>
            <th style={thStyle}>Course</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={tdStyle}>{s.id}</td>
              <td style={tdStyle}>{s.name}</td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>{s.phone}</td>
              <td style={tdStyle}>{s.course}</td>
              <td style={tdStyle}>
                <button onClick={() => handleEdit(s)} style={btnStyle('#FFA500')}>Edit</button>
                <button onClick={() => handleDelete(s.id)} style={btnStyle('#f44336')}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const inputStyle = { display: 'block', width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' };
const btnStyle = (bg) => ({ background: bg, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' });
const thStyle = { padding: '12px', textAlign: 'left' };
const tdStyle = { padding: '10px' };

export default App;