import { Link } from 'react-router-dom';
import { HiOutlineExclamationCircle } from 'react-icons/hi';

const NotFound = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        gap: '400px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        <HiOutlineExclamationCircle
          aria-hidden="true"
          style={{
            width: '44px',
            height: '44px',
          }}
        />

        <h1>404</h1>
        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you are looking for doesn’t exist or has been moved.
        </p>

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
};

export default NotFound;
