// src/web3Config.tsx
import '@rainbow-me/rainbowkit/styles.css';
import {getDefaultConfig, RainbowKitProvider, darkTheme} from '@rainbow-me/rainbowkit';
import {WagmiProvider, http} from 'wagmi';
import {QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { sepolia } from 'wagmi/chains';

//Cargo id de proyecto
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

// ⚠️ Verificación: si el projectId falta, muestro el error en consola
if (!projectId) {
  console.error(
    '❌ FALTA el Project ID de WalletConnect. Poner archivo .env en la raíz con:\nVITE_WALLETCONNECT_PROJECT_ID=tu_project_id_real'
  );
}
const config = getDefaultConfig({
  appName: 'APOM DApp',
  projectId, // toma ID de .env
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(),
  },
});

const queryClient = new QueryClient();

export function Web3Provider({ children }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          modalSize="compact"
          theme={darkTheme({
            accentColor: '#6366f1',
            borderRadius: 'large',
          })}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
