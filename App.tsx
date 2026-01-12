
import React, { useState, useEffect } from 'react';
import { Gauge } from './components/Gauge';
import { PIDControls } from './components/PIDControls';
import { bleService } from './services/bleService';
import { PIDValues, MechanicalSettings, DeviceStatus } from './types';
import { Bluetooth, BluetoothConnected, Zap, Radio } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<DeviceStatus>({
    isConnected: false,
    batteryLevel: 100,
    deviceName: null,
    rpm: 0,
    targetRpm: 0,
  });

  const [pid, setPid] = useState<PIDValues>({ p: 1.25, i: 0.1, d: 0.05 });
  const [mech, setMech] = useState<MechanicalSettings>({
    direction: 'CW',
    rackTeeth: 48
  });

  useEffect(() => {
    bleService.onRPMUpdate = (rpm) => setStatus(prev => ({ ...prev, rpm }));
    bleService.onDisconnect = () => setStatus(prev => ({ ...prev, isConnected: false }));
  }, []);

  const handleConnect = async () => {
    const ok = await bleService.connect();
    if (ok) setStatus(prev => ({ ...prev, isConnected: true }));
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-gray-100 font-sans pb-10">
      {/* Status Bar Fake for Android feeling */}
      <div className="h-6 bg-black/40 w-full"></div>
      
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-center border-b border-gray-800/50 bg-[#0a0f1a]/80 backdrop-blur-xl sticky top-0 z-50">
        <div>
          <h1 className="text-lg font-black tracking-tighter text-white flex items-center gap-2">
            <Zap size={20} className="text-yellow-400 fill-yellow-400" />
            MOTOCONTROL <span className="text-blue-500">PRO</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Controle de Alta Precisão</p>
        </div>
        
        <button
          onClick={status.isConnected ? () => bleService.disconnect() : handleConnect}
          className={`p-3 rounded-2xl transition-all shadow-lg active:scale-90
            ${status.isConnected ? 'bg-green-500/20 text-green-400' : 'bg-blue-600 text-white'}`}
        >
          {status.isConnected ? <BluetoothConnected size={24} /> : <Bluetooth size={24} />}
        </button>
      </header>

      <main className="px-5 pt-8 space-y-8 max-w-lg mx-auto">
        {/* Hero Gauge */}
        <section className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="bg-gray-900/50 rounded-[2.5rem] p-6 border border-gray-800 shadow-2xl">
            <Gauge value={status.rpm} max={3000} label="Velocidade" />
            
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-black/40 p-4 rounded-3xl border border-gray-800 text-center">
                <p className="text-[9px] font-bold text-gray-500 uppercase mb-1">Rotação Digital</p>
                <p className="text-3xl font-mono font-black text-blue-400 tracking-tighter">
                  {Math.round(status.rpm).toString().padStart(4, '0')}
                </p>
              </div>
              <div className="bg-black/40 p-4 rounded-3xl border border-gray-800 text-center">
                <p className="text-[9px] font-bold text-gray-500 uppercase mb-1">Status Link</p>
                <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase">
                  <Radio size={14} className={status.isConnected ? 'text-green-500 animate-pulse' : 'text-red-500'} />
                  <span className={status.isConnected ? 'text-green-500' : 'text-red-500'}>
                    {status.isConnected ? 'Ativo' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Configuration */}
        <PIDControls 
          initialValues={pid}
          onUpdate={setPid}
          mechSettings={mech}
          onMechUpdate={setMech}
          isConnected={status.isConnected}
        />

        {/* Info Footer */}
        <div className="text-center pt-8 opacity-30 text-[10px] font-bold uppercase tracking-[0.3em]">
          Hardware Interface v2.4 // 2024
        </div>
      </main>
    </div>
  );
};

export default App;
