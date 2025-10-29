import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useSignMessage } from 'wagmi';

export default function WalletConnect() {
  const { address, isConnected } = useAccount();
  const [signature, setSignature] = useState<string | null>(null);

  const { signMessage } = useSignMessage({
    mutation: {
      onSuccess(data) {
        setSignature(data);
      },
      onError(error) {
        console.error('Error firmando mensaje:', error);
      },
    },
  });

  return (
    <div className="mb-4 text-center">
      <ConnectButton />

      {isConnected && (
        <div className="mt-2">
          <p className="text-sm">Wallet conectada: {address}</p>

          <button
            onClick={() =>
              signMessage({
                account: address,
                message: 'Hola desde APOM DApp!',
              })
            }
            className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-700 mt-2 text-white text-sm"
          >
            Firmar mensaje
          </button>

          {signature && (
            <pre className="mt-2 text-xs bg-gray-800 p-2 rounded break-all max-w-xs mx-auto">
              {signature}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
