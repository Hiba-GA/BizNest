import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../../contexts/UserContext';
import * as testService from '../../services/testService';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        setIsLoading(true);
        const data = await testService.test();
        setMessage(data.message);
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };
    if (user) fetchTest();
  }, [user]);

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Welcome, <span>{user.username}</span></h1>
        <div className="status-badge">Authenticated</div>
      </div>

      <section className="dashboard-content">
        <div className="info-card">
          <h3>Account Security</h3>
          <p>This is the dashboard page where you can test your authentication.</p>
          
          <div className="api-response">
            <span className="label">Server Response:</span>
            <p className="message-text">
              {isLoading ? "Fetching data..." : message}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;