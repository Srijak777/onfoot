import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API } from '../api';

function Dashboard() {
  const [courts, setCourts] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(API + '/courts')
      .then((res) => res.json())
      .then((data) => setCourts(data))
      .catch(() => setMessage('Cannot reach the server'));
  }, []);

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>
      <p className="sub">Manage your courts</p>

      <section className="stats">
        <div className="card stat"><b>{courts.length}</b><p>Courts</p></div>
      </section>

      <div className="section-head">
        <h3>Courts</h3>
        <Link to="/add-court" className="btn-sm">+ Add court</Link>
      </div>
      <p>{message}</p>

      <div className="courts">
        {courts.map((court) => (
          <article key={court._id} className="card court">
            <div>
              <h4>{court.name}</h4>
              <p>{court.sport} : {court.price}</p>
              <p>{court.opens} to {court.closes}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
