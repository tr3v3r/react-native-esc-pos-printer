jest.mock('react-native', () => ({
  Platform: { OS: 'android', Version: 30 },
  PermissionsAndroid: {
    PERMISSIONS: {
      ACCESS_FINE_LOCATION: 'android.permission.ACCESS_FINE_LOCATION',
    },
    RESULTS: { GRANTED: 'granted' },
    check: jest.fn().mockResolvedValue(true),
    requestMultiple: jest.fn(),
  },
}));

jest.mock('../../specs', () => ({
  EscPosPrinterDiscovery: {
    enableLocationSetting: jest.fn(),
    enableLocationSettingSuccess: jest.fn(() => ({ remove: jest.fn() })),
    enableLocationSettingFailure: jest.fn(() => ({ remove: jest.fn() })),
    onDiscovery: jest.fn(() => ({ remove: jest.fn() })),
    startDiscovery: jest.fn().mockResolvedValue(undefined),
    stopDiscovery: jest.fn().mockResolvedValue(undefined),
  },
}));

jest.mock('../constants', () => ({
  DEFAULT_DISCOVERY_TIMEOUT: 10000,
  DiscoveryErrorResult: { ERR_FAILURE: 251, PERMISSION_ERROR: -2 },
  DiscoveryErrorMessageMapping: {
    251: 'An unknown error occurred.',
    '-2': 'Permission error',
  },
  DiscoveryErrorStatusMapping: {
    251: 'ERR_FAILURE',
    '-2': 'PERMISSION_ERROR',
  },
  DiscoveryDeviceTypeMapping: {},
  PrinterPairBluetoothErrorMessageMapping: {},
  PrinterPairBluetoothErrorStatusMapping: {},
}));

import { EscPosPrinterDiscovery } from '../../specs';
import { PrintersDiscovery } from '../PrintersDiscovery';

describe('PrintersDiscovery.start when location settings cannot be changed', () => {
  it('finishes and reports an error when the native call rejects', async () => {
    (
      EscPosPrinterDiscovery.enableLocationSetting as jest.Mock
    ).mockRejectedValue(new Error('SETTINGS_CHANGE_UNAVAILABLE'));

    const onError = jest.fn();
    const unsubscribe = PrintersDiscovery.onError(onError);

    const result = await Promise.race([
      PrintersDiscovery.start().then(() => 'settled'),
      new Promise((resolve) => setTimeout(() => resolve('pending'), 50)),
    ]);
    unsubscribe();

    expect(result).toBe('settled');
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({
        methodName: 'start',
        status: 'ERR_FAILURE',
      })
    );
  });
});
