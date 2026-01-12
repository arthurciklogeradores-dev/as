
export interface PIDValues {
  p: number;
  i: number;
  d: number;
}

export interface MechanicalSettings {
  direction: 'CW' | 'CCW';
  rackTeeth: number;
}

export interface DeviceStatus {
  isConnected: boolean;
  batteryLevel: number;
  deviceName: string | null;
  rpm: number;
  targetRpm: number;
}

export const BLE_UUIDS = {
  SERVICE: '0000ffe0-0000-1000-8000-00805f9b34fb',
  CHARACTERISTIC_RPM: '0000ffe1-0000-1000-8000-00805f9b34fb',
  CHARACTERISTIC_PID: '0000ffe2-0000-1000-8000-00805f9b34fb',
  CHARACTERISTIC_SETTINGS: '0000ffe3-0000-1000-8000-00805f9b34fb',
};
