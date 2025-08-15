# Bot BNB - Trading Automatizado 🚀

> **Sistema de trading automatizado para BNB** com integração completa à Binance API e transferências automáticas para carteira BSC.

## 🎯 **Características Principais**

### 💰 **Portfolio Inteligente**
- **Saldo inicial**: $3,987 USDT
- **Gestão automática** de capital e lucros
- **Performance tracking** em tempo real
- **Histórico completo** de todas as operações

### 🤖 **Bot de Trading Avançado**
- **Trading automatizado** no par BNB/USDT
- **Take Profit**: +30% (fechamento automático com lucro)
- **Stop Loss**: -10% (proteção contra perdas)
- **Monitoramento contínuo** de preços em tempo real
- **Execução instantânea** de ordens via Binance API

### 🔄 **Transferências Automáticas**
- **Auto-transfer** de lucros para carteira BSC
- **Wallet Address**: `0x18FfAB17283C3257245025180Eb8844F2305Ca81`
- **Rede**: Binance Smart Chain (BSC)
- **Gas otimizado** para transações eficientes

## 🛠 **Configurações Técnicas**

### 📊 **Binance API**
```javascript
API_KEY = "gVNMEVYW1CYLCSIhlOCYDOAW8jwXCVrEWT7xAiiYDHaWxHpQIsxIhPdthYQGNRT9"
API_SECRET = "paraAi0wBCaQO1dLS7ewFJEdgiCFA7dVoY661gC4QB9xBmyDliondhBWXXQxs2uAEX"
BASE_URL = "https://api.binance.com"
```

### 🔐 **Wallet BSC**
```javascript
PRIVATE_KEY = "bdaa6ac8a39c2d9b0bfd546ab55061b8f74b29ee7ee3ab608a1d2e7014f4135c"
WALLET_ADDRESS = "0x18FfAB17283C3257245025180Eb8844F2305Ca81"
RPC_URL = "https://bsc-dataseed.binance.org/"
GAS_LIMIT = 300000
DEPOSIT_KEY = "900000"
```

## 🚀 **Como Usar**

### 1. **Configurar Trade**
- Defina o valor do trade (ex: 5 BNB)
- O bot comprará BNB automaticamente no mercado
- Monitoramento de preço iniciará imediatamente

### 2. **Monitoramento Automático**
- **Lucro**: Fecha automaticamente com +30% de ganho
- **Prejuízo**: Protege o capital fechando com -10% de perda
- **Tempo real**: Atualização contínua de preços

### 3. **Transferência de Lucros**
- Lucros são **automaticamente transferidos** para a carteira BSC
- Transação processada na Binance Smart Chain
- Saldo atualizado em tempo real

## 📈 **Interface do Sistema**

### 🎛 **Dashboard Principal**
- **Portfólio**: Visualização completa do saldo e performance
- **Bot Status**: Indicador visual do status do bot (Ativo/Parado/Erro)
- **Trade Atual**: Detalhes da operação em andamento
- **Configurações**: Ajuste de valores e parâmetros

### 📊 **Histórico de Trades**
- Lista completa de todas as operações
- **Detalhes**: Entrada, saída, P&L, percentual
- **Categorização**: Lucro/Prejuízo com cores distintas
- **Timestamps**: Data e hora de cada operação

### 💳 **Informações da Carteira**
- **Endereço**: Visualização e cópia do wallet address
- **Rede**: Confirmação da BSC connection
- **Status**: Indicador de conexão em tempo real
- **Auto Transfer**: Status das transferências automáticas

## 🔧 **Stack Tecnológico**

```javascript
// Frontend Framework
React 18 (Hooks, Components)

// Styling & UI
TailwindCSS (Utility-first CSS)
Lucide Icons (Modern icons)

// APIs & Services
Binance API (Trading operations)
BSC Integration (Wallet transfers)

// Build & Development
Babel Standalone (JSX transpilation)
Vanilla JS (No build tools required)
```

## 📁 **Estrutura do Projeto**

```
bot-bnb/
├── 📄 index.html              # Entry point da aplicação
├── ⚛️ app.js                  # Componente principal e lógica
├── 📂 components/
│   ├── 🏠 Header.js           # Cabeçalho com status
│   ├── 💰 PortfolioCard.js    # Card do portfólio
│   ├── 🤖 TradingBot.js       # Interface do bot
│   ├── 📊 TradeHistory.js     # Histórico de trades
│   └── 💳 WalletInfo.js       # Informações da carteira
├── 🔧 utils/
│   ├── 📈 binanceService.js   # Integração Binance API
│   └── 💳 walletService.js    # Serviços de carteira BSC
└── 📖 README.md               # Esta documentação
```

## ⚡ **Funcionalidades Avançadas**

### 🎯 **Trading Inteligente**
- **Ordem de Mercado**: Execução instantânea ao preço atual
- **Monitoramento 24/7**: Verificação de preços a cada 5 segundos
- **Gestão de Risco**: Stop loss e take profit automáticos
- **Portfolio Protection**: Proteção do capital investido

### 🔄 **Automação Completa**
- **Zero Intervenção**: Bot opera completamente sozinho
- **Transferências Automáticas**: Lucros enviados automaticamente
- **Reinvestimento**: Capital disponível para novos trades
- **Logs Detalhados**: Registro completo de todas as operações

### 📱 **Interface Responsiva**
- **Design Moderno**: Interface dark theme profissional
- **Mobile Friendly**: Otimizado para dispositivos móveis
- **Real-time Updates**: Atualizações em tempo real
- **Visual Indicators**: Indicadores visuais claros de status

## 🚀 **Como Executar**

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/bot-bnb

# Navegue até a pasta
cd bot-bnb

# Abra no navegador
open index.html

# Ou use um servidor local
python -m http.server 8000
# Acesse: http://localhost:8000
```

## ⚠️ **Importante**

- **API Keys**: Mantenha suas chaves seguras e nunca as compartilhe
- **Private Key**: Proteja sua chave privada da carteira
- **Testnet**: Considere usar a testnet para testes iniciais
- **Riscos**: Trading envolve riscos, use apenas capital que pode perder

## 📞 **Suporte**

Para dúvidas ou suporte técnico, entre em contato através dos canais oficiais.

---

**⭐ Bot BNB - Trading Automatizado Inteligente ⭐**

*Desenvolvido com React + Binance API + BSC Integration*