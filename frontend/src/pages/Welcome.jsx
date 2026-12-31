import { Link } from 'react-router-dom';

function Welcome() {
  return (
    <div>
      <h2>Welcome to ONFOOT</h2>
      <p>Book a court near you, or manage your own courts.</p>
      <br />
      <div className="courts">
        <Link to="/" className="card">
          <h3>I am a Player</h3>
          <p>Find courts and book a time slot.</p>
        </Link>
        <Link to="/login" className="card">
          <h3>I am a court owner</h3>
          <p>Add courts and manage bookings.</p>
        </Link>
      </div>
    </div>
  );
}

export default Welcome;
