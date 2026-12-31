import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API, SPORTS } from '../api';

const OPENS = ['6:00 AM', '7:00 AM'];
const CLOSES = ['8:00 PM', '9:00 PM'];

function AddCourt() {
  const navigate = useNavigate();
  const [court, setCourt] = useState({
    name: '', sport: 'Futsal', location: '', price: '', opens: OPENS[0], closes: CLOSES[0]
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  function change(e) {
    setCourt({ ...court, [e.target.name]: e.target.value });
  }

  async function save() {
    // Check empty fields first
    const found = {};
    if (!court.name) found.name = 'Court name is required';
    if (!court.location) found.location = 'Location is required';
    if (!court.price) found.price = 'Enter the price per hour';
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      const res = await fetch(API + '/courts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(court)
      });
      const data = await res.json();
      if (!res.ok) return setMessage(data.message);
      navigate('/dashboard');
    } catch (err) {
      setMessage('Cannot reach the server');
    }
  }

  // Text box with its error message
  function input(name, label) {
    return (
      <div className={errors[name] ? 'field error' : 'field'}>
        <label>{label}</label>
        <input name={name} value={court[name]} onChange={change} />
        {errors[name] && <p className="msg">{errors[name]}</p>}
      </div>
    );
  }

  // Drop down list
  function select(name, label, options) {
    return (
      <div className="field">
        <label>{label}</label>
        <select name={name} value={court[name]} onChange={change}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
    );
  }

  return (
    <div className="form">
      <h2 className="page-title">Add court</h2>
      {input('name', 'Court Name')}
      {select('sport', 'Sport', SPORTS)}
      {input('location', 'Location')}
      {input('price', 'Price per hour')}
      <div className="time-row">
        {select('opens', 'Opens', OPENS)}
        {select('closes', 'Closes', CLOSES)}
      </div>
      <p className="msg">{message}</p>
      <div className="actions">
        <Link to="/dashboard" className="btn-outline">Cancel</Link>
        <button className="btn-primary" onClick={save}>Save court</button>
      </div>
    </div>
  );
}

export default AddCourt;
