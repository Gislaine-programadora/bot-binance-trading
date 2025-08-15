function Header() {
  try {
    return (
      <header className="bot-panel" data-name="header" data-file="components/Header.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
              <div className="icon-zap text-white text-xl"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Bot BNB</h1>
              <p className="text-[var(--text-secondary)]">Trading Automatizado</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="status-indicator bg-green-500"></div>
              <span className="text-[var(--text-secondary)] text-sm">Conectado à Binance</span>
            </div>
            
            <div className="text-right">
              <div className="text-[var(--accent-gold)] font-bold">BNB/USDT</div>
              <div className="text-xs text-[var(--text-secondary)]">Pair Principal</div>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}