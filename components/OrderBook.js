function OrderBook({ crypto }) {
  try {
    const [orderData] = React.useState({
      bids: [
        { price: 74.13, amount: 1200, type: 'Testsign' },
        { price: 51.43, amount: 800, type: 'Creatsign' },
        { price: 22.30, amount: 1500, type: 'Testsign' },
        { price: 5.30, amount: 2000, type: 'Feedback' },
        { price: 38.00, amount: 900, type: 'Feedback' }
      ],
      asks: [
        { price: 37.60, amount: 1100, type: 'Research' },
        { price: 17.80, amount: 750, type: 'Testsign' },
        { price: 50.45, amount: 1300, type: 'Testsign' }
      ]
    });

    return (
      <div data-name="order-book" data-file="components/OrderBook.js">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold text-sm">Orders</h3>
          <span className="text-[var(--text-secondary)] text-xs">Live</span>
        </div>
        
        <div className="bg-[var(--secondary-bg)] rounded-lg p-3">
          <div className="space-y-1">
            <div className="text-[var(--text-secondary)] text-xs font-medium mb-1">
              ASKS
            </div>
            
            {orderData.asks.slice(0, 3).map((order, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <span className="text-red-400">{order.price}</span>
                <span className="text-white">${order.amount}</span>
              </div>
            ))}

            <div className="border-t border-[var(--border-color)] my-2"></div>
            
            <div className="text-[var(--text-secondary)] text-xs font-medium mb-1">
              BIDS
            </div>
            
            {orderData.bids.slice(0, 3).map((order, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <span className="text-green-400">{order.price}</span>
                <span className="text-white">${order.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('OrderBook component error:', error);
    return null;
  }
}