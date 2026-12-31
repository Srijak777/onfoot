import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API } from '../api';

// "8:00 PM" -> 20
function toHour(text) {
  const hour = parseInt(text) % 12;
  return text.includes('PM') ? hour + 12 : hour;
}

// 20 -> "8:00 PM"
function toText(hour) {
  return (hour % 12 || 12) + ':00 ' + (hour < 12 ? 'AM' : 'PM');
}

function CourtDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString('en-CA');

  const [court, setCourt] = useState(null);
  const [date, setDate] = useState(today);
  const [booked, setBooked] = useState([]);
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');

  async function loadBooked() {
    const res = await fetch(API + '/bookings/booked?court=' + id + '&date=' + date);
    setBooked(await res.json());
  }

  useEffect(() => {
    fetch(API + '/courts')
      .then((res) => res.json())
      .then((courts) => setCourt(courts.find((c) => c._id === id)))
      .catch(() => setMessage('Cannot reach the server'));
  }, [id]);

  useEffect(() => {
    setTime('');
    loadBooked().catch(() => setMessage('Cannot reach the server'));
  }, [id, date]);

  async function book() {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    if (!time) return setMessage('Please choose a time');

    const res = await fetch(API + '/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ court: id, date, time })
    });
    const data = await res.json();
    setMessage(data.message);
    setTime('');
    loadBooked();
  }

  if (!court) return <p>{message || 'Loading...'}</p>;

  // One button for each hour the court is open
  const hours = [];
  for (let h = toHour(court.opens || '6:00 AM'); h < toHour(court.closes || '8:00 PM'); h++) {
    hours.push(h);
  }

  return (
    <div className="detail">
      <div>
        <h1 className="title">{court.name}</h1>
        <p className="meta">{court.sport} : {court.location}</p>
        <p className="price">{court.price} per hour</p>
      </div>

      <div className="picker">
        <h3>Pick a date</h3>
        <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />

        <h3>Pick a time</h3>
        <div className="slots">
          {hours.map((h) => {
            const slot = toText(h);
            const isBooked = booked.includes(slot);
            const isPast = date === today && h <= new Date().getHours();
            let style = 'slot';
            if (isBooked || isPast) style = 'slot booked';
            else if (time === slot) style = 'slot selected';

            return (
              <button key={slot} className={style} disabled={isBooked || isPast} onClick={() => setTime(slot)}>
                <span>{slot}</span>
                <small>{isBooked ? 'Booked' : isPast ? 'Over' : time === slot ? 'Selected' : 'Free'}</small>
              </button>
            );
          })}
        </div>

        <button className="btn" onClick={book}>Book</button>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default CourtDetails;
