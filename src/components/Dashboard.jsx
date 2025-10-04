import React from 'react';

const Dashboard = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to Bitqrode Dashboard</h1>
      <p style={styles.subtitle}>Your investment journey starts here!</p>
      
      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Balance</h3>
          <p style={styles.balance}>$0.00</p>
        </div>
        
        <div style={styles.card}>
          <h3>Active Investments</h3>
          <p style={styles.count}>0</p>
        </div>
        
        <div style={styles.card}>
          <h3>Total Profit</h3>
          <p style={styles.profit}>$0.00</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  title: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '40px'
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  balance: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#007bff',
    margin: '10px 0 0 0'
  },
  count: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#28a745',
    margin: '10px 0 0 0'
  },
  profit: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#ffc107',
    margin: '10px 0 0 0'
  }
};

export default Dashboard;