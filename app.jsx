const { useState, useEffect, useRef } = React;

const SWINGR = () => {
  const [stocks, setStocks] = useState([
    { id: 1, symbol: 'AAPL', name: 'Apple Inc.', price: 185.42, change: 2.45, quantity: 10 },
    { id: 2, symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.58, change: -1.23, quantity: 5 },
    { id: 3, symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 3.12, quantity: 8 },
    { id: 4, symbol: 'TSLA', name: 'Tesla Inc.', price: 245.67, change: -2.89, quantity: 3 },
    { id: 5, symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.32, change: 1.56, quantity: 2 }
  ]);

  const [portfolio, setPortfolio] = useState([
    { symbol: 'AAPL', quantity: 10, buyPrice: 165.00, totalValue: 1854.20 },
    { symbol: 'GOOGL', quantity: 5, buyPrice: 140.00, totalValue: 712.90 },
    { symbol: 'MSFT', quantity: 8, buyPrice: 350.00, totalValue: 3031.28 }
  ]);

  const [trades, setTrades] = useState([
    { id: 1, type: 'BUY', symbol: 'AAPL', quantity: 10, price: 165.00, date: '2024-01-10', time: '09:30 AM' },
    { id: 2, type: 'SELL', symbol: 'GOOGL', quantity: 2, price: 140.00, date: '2024-01-09', time: '02:15 PM' },
    { id: 3, type: 'BUY', symbol: 'MSFT', quantity: 8, price: 350.00, date: '2024-01-08', time: '10:45 AM' }
  ]);

  const [activeTab, setActiveTab] = useState('market');
  const [selectedStock, setSelectedStock] = useState(null);
  const [tradeMode, setTradeMode] = useState(null);
  const [tradeQty, setTradeQty] = useState('');
  const [balance, setBalance] = useState(50000);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() - 0.5) * 2,
        change: stock.change + (Math.random() - 0.5) * 0.5
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Draw chart
  useEffect(() => {
    if (selectedStock && chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Mon', 'Tue'];
      const prices = [selectedStock.price - 15, selectedStock.price - 12, selectedStock.price - 8, selectedStock.price - 5, selectedStock.price - 2, selectedStock.price + 1, selectedStock.price];
      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: days,
          datasets: [{
            label: `${selectedStock.symbol} Price`,
            data: prices,
            borderColor: '#00d4ff',
            backgroundColor: 'rgba(0, 212, 255, 0.1)',
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#00d4ff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            filler: { propagate: true }
          },
          scales: {
            y: {
              beginAtZero: false,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: '#888' }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#888' }
            }
          }
        }
      });
    }
  }, [selectedStock]);

  const handleBuy = () => {
    if (!selectedStock || !tradeQty) return;
    const total = selectedStock.price * parseInt(tradeQty);
    if (balance >= total) {
      setBalance(balance - total);
      setTrades([{
        id: trades.length + 1,
        type: 'BUY',
        symbol: selectedStock.symbol,
        quantity: parseInt(tradeQty),
        price: selectedStock.price,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      }, ...trades]);
      setTradeQty('');
      setTradeMode(null);
    }
  };

  const handleSell = () => {
    if (!selectedStock || !tradeQty) return;
    const total = selectedStock.price * parseInt(tradeQty);
    setBalance(balance + total);
    setTrades([{
      id: trades.length + 1,
      type: 'SELL',
      symbol: selectedStock.symbol,
      quantity: parseInt(tradeQty),
      price: selectedStock.price,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    }, ...trades]);
    setTradeQty('');
    setTradeMode(null);
  };

  const portfolioValue = portfolio.reduce((sum, item) => sum + item.totalValue, 0);
  const totalValue = balance + portfolioValue;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      width: '100vw',
      backgroundColor: '#0a0e1a',
      color: '#e0e0e0'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px',
        backgroundColor: '#0f1419',
        borderBottom: '1px solid #1a1f2e',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '24px', color: '#00d4ff', marginBottom: '4px' }}>💹 SWINGR</h1>
        <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>Advanced Trading Platform</p>
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        paddingBottom: '70px'
      }}>
        {/* Market Tab */}
        {activeTab === 'market' && (
          <div>
            {/* Market Summary */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              padding: '12px'
            }}>
              <div style={{
                backgroundColor: '#1a1f2e',
                padding: '12px',
                borderRadius: '8px',
                borderLeft: '3px solid #00d4ff'
              }}>
                <p style={{ fontSize: '12px', color: '#888', margin: '0 0 4px 0' }}>Portfolio Value</p>
                <p style={{ fontSize: '18px', color: '#00d4ff', margin: '0', fontWeight: 'bold' }}>${portfolioValue.toFixed(2)}</p>
              </div>
              <div style={{
                backgroundColor: '#1a1f2e',
                padding: '12px',
                borderRadius: '8px',
                borderLeft: '3px solid #00ff88'
              }}>
                <p style={{ fontSize: '12px', color: '#888', margin: '0 0 4px 0' }}>Cash Balance</p>
                <p style={{ fontSize: '18px', color: '#00ff88', margin: '0', fontWeight: 'bold' }}>${balance.toFixed(2)}</p>
              </div>
            </div>

            {/* Stock List */}
            <div style={{ padding: '12px' }}>
              <h2 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>📊 Market</h2>
              {stocks.map(stock => (
                <div
                  key={stock.id}
                  onClick={() => setSelectedStock(stock)}
                  style={{
                    backgroundColor: selectedStock?.id === stock.id ? '#1a2a3e' : '#1a1f2e',
                    padding: '12px',
                    marginBottom: '8px',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    border: selectedStock?.id === stock.id ? '2px solid #00d4ff' : '1px solid transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  <div>
                    <p style={{ fontSize: '14px', color: '#00d4ff', margin: '0', fontWeight: 'bold' }}>{stock.symbol}</p>
                    <p style={{ fontSize: '11px', color: '#888', margin: '2px 0 0 0' }}>{stock.name}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '14px', color: '#fff', margin: '0', fontWeight: 'bold' }}>${stock.price.toFixed(2)}</p>
                    <p style={{
                      fontSize: '12px',
                      margin: '2px 0 0 0',
                      color: stock.change >= 0 ? '#00ff88' : '#ff4444'
                    }}>
                      {stock.change >= 0 ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === 'portfolio' && (
          <div style={{ padding: '12px' }}>
            <h2 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>🏆 My Portfolio</h2>
            <div style={{
              backgroundColor: '#1a1f2e',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '16px',
              borderLeft: '3px solid #00d4ff'
            }}>
              <p style={{ fontSize: '12px', color: '#888', margin: '0 0 8px 0' }}>Total Value</p>
              <p style={{ fontSize: '28px', color: '#00d4ff', margin: '0', fontWeight: 'bold' }}>${totalValue.toFixed(2)}</p>
              <p style={{ fontSize: '12px', color: '#00ff88', margin: '8px 0 0 0' }}>Gain/Loss: +${(totalValue - 50000).toFixed(2)}</p>
            </div>
            {portfolio.length > 0 ? portfolio.map((item, idx) => (
              <div key={idx} style={{
                backgroundColor: '#1a1f2e',
                padding: '12px',
                marginBottom: '8px',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <p style={{ fontSize: '14px', color: '#00d4ff', margin: '0', fontWeight: 'bold' }}>{item.symbol}</p>
                  <p style={{ fontSize: '11px', color: '#888', margin: '2px 0 0 0' }}>Qty: {item.quantity} @ ${item.buyPrice.toFixed(2)}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '14px', color: '#fff', margin: '0', fontWeight: 'bold' }}>${item.totalValue.toFixed(2)}</p>
                </div>
              </div>
            )) : <p style={{ color: '#888' }}>No holdings yet</p>}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div style={{ padding: '12px' }}>
            <h2 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>📈 Trade History</h2>
            {trades.length > 0 ? trades.map(trade => (
              <div key={trade.id} style={{
                backgroundColor: '#1a1f2e',
                padding: '12px',
                marginBottom: '8px',
                borderRadius: '8px',
                borderLeft: `3px solid ${trade.type === 'BUY' ? '#00ff88' : '#ff4444'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{
                      fontSize: '14px',
                      margin: '0',
                      fontWeight: 'bold',
                      color: trade.type === 'BUY' ? '#00ff88' : '#ff4444'
                    }}>
                      {trade.type} {trade.symbol}
                    </p>
                    <p style={{ fontSize: '11px', color: '#888', margin: '2px 0 0 0' }}>{trade.date} • {trade.time}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '14px', color: '#fff', margin: '0', fontWeight: 'bold' }}>Qty: {trade.quantity}</p>
                    <p style={{ fontSize: '12px', color: '#00d4ff', margin: '2px 0 0 0' }}>${(trade.quantity * trade.price).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            )) : <p style={{ color: '#888' }}>No trades yet</p>}
          </div>
        )}

        {/* Details Tab */}
        {activeTab === 'details' && selectedStock && (
          <div style={{ padding: '12px' }}>
            <h2 style={{ fontSize: '16px', marginBottom: '12px', color: '#fff' }}>{selectedStock.symbol} - {selectedStock.name}</h2>
            <canvas ref={chartRef} style={{
              width: '100%',
              height: '250px',
              marginBottom: '16px',
              borderRadius: '8px',
              backgroundColor: '#1a1f2e'
            }}></canvas>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '16px'
            }}>
              <div style={{
                backgroundColor: '#1a1f2e',
                padding: '12px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <p style={{ fontSize: '12px', color: '#888', margin: '0 0 8px 0' }}>Current Price</p>
                <p style={{ fontSize: '18px', color: '#00d4ff', margin: '0', fontWeight: 'bold' }}>${selectedStock.price.toFixed(2)}</p>
              </div>
              <div style={{
                backgroundColor: '#1a1f2e',
                padding: '12px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <p style={{ fontSize: '12px', color: '#888', margin: '0 0 8px 0' }}>24h Change</p>
                <p style={{
                  fontSize: '18px',
                  margin: '0',
                  fontWeight: 'bold',
                  color: selectedStock.change >= 0 ? '#00ff88' : '#ff4444'
                }}>
                  {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)}%
                </p>
              </div>
            </div>
            {tradeMode ? (
              <div>
                <input
                  type="number"
                  placeholder="Enter quantity"
                  value={tradeQty}
                  onChange={(e) => setTradeQty(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginBottom: '8px',
                    backgroundColor: '#1a1f2e',
                    color: '#fff',
                    border: '1px solid #00d4ff',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                />
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px'
                }}>
                  <button
                    onClick={() => setTradeMode(null)}
                    style={{
                      padding: '10px',
                      backgroundColor: '#1a1f2e',
                      color: '#888',
                      border: '1px solid #888',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={tradeMode === 'buy' ? handleBuy : handleSell}
                    style={{
                      padding: '10px',
                      backgroundColor: tradeMode === 'buy' ? '#00ff88' : '#ff4444',
                      color: '#000',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}
                  >
                    Confirm {tradeMode === 'buy' ? 'Buy' : 'Sell'}
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px'
              }}>
                <button
                  onClick={() => setTradeMode('buy')}
                  style={{
                    padding: '12px',
                    backgroundColor: '#00ff88',
                    color: '#000',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}
                >
                  💰 Buy
                </button>
                <button
                  onClick={() => setTradeMode('sell')}
                  style={{
                    padding: '12px',
                    backgroundColor: '#ff4444',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}
                >
                  📉 Sell
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70px',
        backgroundColor: '#0f1419',
        borderTop: '1px solid #1a1f2e',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0'
      }}>
        {[
          { id: 'market', icon: '📊', label: 'Market' },
          { id: 'details', icon: '📈', label: 'Details' },
          { id: 'portfolio', icon: '🏆', label: 'Portfolio' },
          { id: 'history', icon: '📋', label: 'History' }
        ].map(tab => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backgroundColor: activeTab === tab.id ? '#1a2a3e' : 'transparent',
              borderTop: activeTab === tab.id ? '2px solid #00d4ff' : 'none',
              transition: 'all 0.2s'
            }}
          >
            <span style={{ fontSize: '20px', marginBottom: '2px' }}>{tab.icon}</span>
            <span style={{
              fontSize: '10px',
              color: activeTab === tab.id ? '#00d4ff' : '#888'
            }}>
              {tab.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<SWINGR />);