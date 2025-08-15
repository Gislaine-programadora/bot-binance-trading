class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--primary-bg)]">
          <div className="text-center text-white">
            <h1 className="text-2xl font-bold mb-4">Algo deu errado</h1>
            <button
              onClick={() => window.location.reload()}
              className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-lg"
            >
              Recarregar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [portfolio, setPortfolio] = React.useState(3987);
  const [botStatus, setBotStatus] = React.useState('stopped');
  const [trades, setTrades] = React.useState([]);
  const [currentTrade, setCurrentTrade] = React.useState(null);
  const [totalProfit, setTotalProfit] = React.useState(0);

  const startBot = async (amount) => {
    try {
      setBotStatus('running');
      
      // Simular criação de trade
      const trade = {
        symbol: 'BNBUSDT',
        side: 'BUY',
        quantity: amount,
        entryPrice: 350 + (Math.random() - 0.5) * 20,
        timestamp: Date.now()
      };
      
      setCurrentTrade(trade);
      setPortfolio(prev => prev - (amount * trade.entryPrice));
      
      // Simular fechamento automático após 10 segundos
      setTimeout(() => {
        closeTrade(trade);
      }, 10000);
      
    } catch (error) {
      console.error('Erro ao iniciar bot:', error);
      setBotStatus('error');
    }
  };

  const closeTrade = (trade) => {
    try {
      const exitPrice = trade.entryPrice * (1 + (Math.random() > 0.7 ? 0.3 : -0.1));
      const profit = trade.quantity * (exitPrice - trade.entryPrice);
      const profitPercent = ((exitPrice - trade.entryPrice) / trade.entryPrice) * 100;
      
      const completedTrade = {
        ...trade,
        exitPrice,
        profit,
        profitPercent,
        type: profit > 0 ? 'profit' : 'loss',
        closedAt: new Date()
      };

      setTrades(prev => [completedTrade, ...prev]);
      setCurrentTrade(null);
      setBotStatus('stopped');
      setTotalProfit(prev => prev + profit);
      setPortfolio(prev => prev + (trade.quantity * exitPrice));
      
    } catch (error) {
      console.error('Erro ao fechar trade:', error);
    }
  };

  return (
    <div className="min-h-screen p-4" data-name="app" data-file="app.js">
      <div className="max-w-6xl mx-auto space-y-6">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PortfolioCard portfolio={portfolio} totalProfit={totalProfit} />
            <TradingBot 
              onStartBot={startBot}
              botStatus={botStatus}
              currentTrade={currentTrade}
            />
          </div>
          
          <div className="space-y-6">
            <WalletInfo />
            <TradeHistory trades={trades} />
          </div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);