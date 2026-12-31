import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API, SPORTS } from '../api';

function Home() {
  const [courts, setCourts] = useState([]);
  const [sport, setSport] = useState('');
  const [message, setMessage] = useState('Loading...');

  // Load courts once when the page opens
  useEffect(() => {
    fetch(API + '/courts')
      .then((res) => res.json())
      .then((data) => { setCourts(data); setMessage(''); })
      .catch(() => setMessage('Cannot reach the server'));
  }, []);

  const found = courts.filter((c) => sport === '' || c.sport === sport);

  return (
    <div>
      <h2>Hi, {localStorage.getItem('name') || 'Player'}</h2>

      <div className="section-head">
        <h3>Courts</h3>
        <select className="filter" value={sport} onChange={(e) => setSport(e.target.value)}>
          <option value="">All sports</option>
          {SPORTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <p>{message || (found.length === 0 && 'No courts found')}</p>

      <div className="courts">
        {found.map((court) => (
          <Link key={court._id} to={'/courts/' + court._id} className="card court">
            <div>
              <h4>{court.name}</h4>
              <p>{court.sport} : {court.location}</p>
              <p>{court.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
