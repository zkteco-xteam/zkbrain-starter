using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Windows.Devices.Bluetooth;
using Windows.Devices.Bluetooth.Advertisement;
using Windows.Devices.Bluetooth.GenericAttributeProfile;
using Windows.Storage.Streams;

namespace ZKBrain.Windows.Demo
{
    /// <summary>
    /// Native Windows 10/11 WinRT Bluetooth Low Energy (BLE) Scanner and Connection Manager.
    /// Uses native OS APIs without any external NuGet dependencies.
    /// </summary>
    public class BleManager
    {
        private static readonly Guid NeuroSkyWriteUuid = new Guid("039affa0-2c94-11e3-9e06-0002a5d5c51b");
        private static readonly Guid NeuroSkyNotifyUuid = new Guid("039afff4-2c94-11e3-9e06-0002a5d5c51b");
        private static readonly Guid NeuroSkyNotifyUuid2 = new Guid("039afff8-2c94-11e3-9e06-0002a5d5c51b");

        private static readonly Guid BatteryCharUuid = new Guid("00002a19-0000-1000-8000-00805f9b34fb");
        private static readonly Guid DisModelUuid = new Guid("00002a24-0000-1000-8000-00805f9b34fb");
        private static readonly Guid DisSerialUuid = new Guid("00002a25-0000-1000-8000-00805f9b34fb");

        private BluetoothLEAdvertisementWatcher _watcher;
        private BluetoothLEDevice _currentDevice;
        private List<GattCharacteristic> _subscribedCharacteristics = new List<GattCharacteristic>();
        private GattCharacteristic _writeCharacteristic;
        private bool _isExactWriteBound = false;
        private Action<byte[]> _onDataReceived;

        public bool IsConnected => _currentDevice != null && _currentDevice.ConnectionStatus == BluetoothConnectionStatus.Connected;
        public bool CanWrite => _writeCharacteristic != null;
        public string ModelNumber { get; private set; } = "";
        public string DeviceSn { get; private set; } = "";
        public int BatteryLevel { get; private set; } = 0;

        public BleManager(Action<byte[]> onDataReceived)
        {
            _onDataReceived = onDataReceived;
        }

        /// <summary>
        /// Auto-scans nearby BLE devices and establishes connection upon keyword match (e.g. MindWave, Brain, EEG, TGAM).
        /// </summary>
        public async Task StartAutoScanAndConnectAsync(string[] nameFilters = null, int timeoutSeconds = 10)
        {
            if (nameFilters == null || nameFilters.Length == 0)
            {
                nameFilters = new[] { "brain", "mind", "eeg", "tgam", "zkt" };
            }

            var tcs = new TaskCompletionSource<ulong>();

            _watcher = new BluetoothLEAdvertisementWatcher
            {
                ScanningMode = BluetoothLEScanningMode.Active
            };

            Console.WriteLine("\n[BLE] Scanning for nearby BCI hardware via Windows native BLE advertisement...");

            _watcher.Received += (sender, args) =>
            {
                string localName = args.Advertisement.LocalName;
                if (!string.IsNullOrEmpty(localName))
                {
                    foreach (var mData in args.Advertisement.ManufacturerData)
                    {
                        if (mData.CompanyId == 0x5A4B || mData.CompanyId == 0x4B5A)
                        {
                            var mReader = DataReader.FromBuffer(mData.Data);
                            byte[] mBytes = new byte[mData.Data.Length];
                            mReader.ReadBytes(mBytes);
                            string advSn = System.Text.Encoding.UTF8.GetString(mBytes).Trim('\0', ' ', '\r', '\n');
                            if (!string.IsNullOrEmpty(advSn)) DeviceSn = advSn;
                        }
                    }
                    Console.WriteLine($"  Discovered device: {localName} (MAC: {args.BluetoothAddress:X}, SN: {(string.IsNullOrEmpty(DeviceSn) ? "--" : DeviceSn)}, RSSI: {args.RawSignalStrengthInDBm} dBm)");

                    foreach (var filter in nameFilters)
                    {
                        if (localName.IndexOf(filter, StringComparison.OrdinalIgnoreCase) >= 0)
                        {
                            Console.WriteLine($"\nMatched target BCI device keyword [{filter}] -> {localName}");
                            _watcher.Stop();
                            tcs.TrySetResult(args.BluetoothAddress);
                            break;
                        }
                    }
                }
            };

            _watcher.Start();

            var timeoutTask = Task.Delay(TimeSpan.FromSeconds(timeoutSeconds));
            var completedTask = await Task.WhenAny(tcs.Task, timeoutTask);

            _watcher.Stop();

            if (completedTask == tcs.Task)
            {
                ulong targetAddress = await tcs.Task;
                await ConnectToDeviceAsync(targetAddress);
            }
            else
            {
                Console.WriteLine("[BLE] Scan timeout. No matching device found within the specified duration.");
            }
        }

        /// <summary>
        /// Connects to specified Bluetooth address.
        /// </summary>
        public async Task<bool> ConnectToDeviceAsync(ulong bluetoothAddress)
        {
            Console.WriteLine($"[BLE] Connecting to device (Address: {bluetoothAddress:X}) ...");

            _currentDevice = await BluetoothLEDevice.FromBluetoothAddressAsync(bluetoothAddress);
            if (_currentDevice == null)
            {
                Console.WriteLine("[BLE] Connection failed: unable to acquire device object.");
                return false;
            }

            Console.WriteLine($"[BLE] Physical link established: {_currentDevice.Name}");

            // Enumerate GATT services
            var gattResult = await _currentDevice.GetGattServicesAsync(BluetoothCacheMode.Uncached);
            if (gattResult.Status != GattCommunicationStatus.Success)
            {
                Console.WriteLine($"[BLE] Failed to retrieve GATT services: {gattResult.Status}");
                return false;
            }

            // Find all characteristics with Notify/Write permission
            _isExactWriteBound = false;
            foreach (var service in gattResult.Services)
            {
                var charResult = await service.GetCharacteristicsAsync(BluetoothCacheMode.Uncached);
                if (charResult.Status == GattCommunicationStatus.Success)
                {
                    foreach (var ch in charResult.Characteristics)
                    {
                        // 1. Precise binding for EEG notify characteristic (039afff4-2c94-11e3-9e06-0002a5d5c51b)
                        if (ch.CharacteristicProperties.HasFlag(GattCharacteristicProperties.Notify))
                        {
                            if (ch.Uuid == NeuroSkyNotifyUuid)
                            {
                                await SubscribeCharacteristicAsync(ch);
                                Console.WriteLine($"  [Exact Match] Subscribed primary NeuroSky EEG notify channel: {ch.Uuid}");
                            }
                            else if (ch.Uuid == NeuroSkyNotifyUuid2)
                            {
                                await SubscribeCharacteristicAsync(ch);
                                Console.WriteLine($"  [Exact Match] Subscribed secondary NeuroSky EEG notify channel: {ch.Uuid}");
                            }
                            else if (ch.Uuid == BatteryCharUuid)
                            {
                                await SubscribeCharacteristicAsync(ch);
                                Console.WriteLine("  [BAS] Subscribed standard battery notify channel (0x2A19)");
                            }
                            else
                            {
                                // Fallback subscription for non-battery notify channels
                                await SubscribeCharacteristicAsync(ch);
                            }
                        }

                        // 2. Precise binding for write characteristic (039affa0-2c94-11e3-9e06-0002a5d5c51b)
                        if (ch.Uuid == NeuroSkyWriteUuid)
                        {
                            _writeCharacteristic = ch;
                            _isExactWriteBound = true;
                            Console.WriteLine($"  [Exact Match] Bound target NeuroSky write channel: {ch.Uuid}");
                        }
                        else if (!_isExactWriteBound && (ch.CharacteristicProperties.HasFlag(GattCharacteristicProperties.Write) ||
                                 ch.CharacteristicProperties.HasFlag(GattCharacteristicProperties.WriteWithoutResponse)))
                        {
                            if (_writeCharacteristic == null)
                            {
                                _writeCharacteristic = ch;
                                Console.WriteLine($"  Discovered fallback command write channel: {ch.Uuid}");
                            }
                        }

                        if (ch.Uuid == DisModelUuid || ch.Uuid == DisSerialUuid || ch.Uuid == BatteryCharUuid)
                        {
                            try
                            {
                                var readRes = await ch.ReadValueAsync(BluetoothCacheMode.Uncached);
                                if (readRes.Status == GattCommunicationStatus.Success)
                                {
                                    var reader = DataReader.FromBuffer(readRes.Value);
                                    byte[] bytes = new byte[readRes.Value.Length];
                                    reader.ReadBytes(bytes);
                                    if (ch.Uuid == BatteryCharUuid && bytes.Length > 0)
                                    {
                                        BatteryLevel = bytes[0];
                                        Console.WriteLine($"  Discovered standard Battery (BAS 0x2A19): {BatteryLevel}%");
                                    }
                                    else if (ch.Uuid == DisModelUuid)
                                    {
                                        ModelNumber = System.Text.Encoding.UTF8.GetString(bytes).Trim('\0', ' ', '\r', '\n');
                                        Console.WriteLine($"  Discovered hardware model (DIS 0x2A24): {ModelNumber}");
                                    }
                                    else if (ch.Uuid == DisSerialUuid)
                                    {
                                        string snVal = System.Text.Encoding.UTF8.GetString(bytes).Trim('\0', ' ', '\r', '\n');
                                        if (!string.IsNullOrEmpty(snVal))
                                        {
                                            DeviceSn = snVal;
                                            Console.WriteLine($"  Discovered hardware serial (DIS 0x2A25): {DeviceSn}");
                                        }
                                    }
                                }
                            }
                            catch { }
                        }
                    }
                }
            }

            if (_subscribedCharacteristics.Count == 0)
            {
                Console.WriteLine("[BLE] No notify-capable characteristic channel found on device!");
                return false;
            }

            Console.WriteLine($"\nSuccessfully subscribed to {_subscribedCharacteristics.Count} EEG notify channels. Real-time demodulation active.");
            return true;
        }

        private async Task SubscribeCharacteristicAsync(GattCharacteristic ch)
        {
            try
            {
                // Write CCCD to enable notifications
                var status = await ch.WriteClientCharacteristicConfigurationDescriptorAsync(
                    GattClientCharacteristicConfigurationDescriptorValue.Notify);

                if (status == GattCommunicationStatus.Success)
                {
                    ch.ValueChanged += OnCharacteristicValueChanged;
                    _subscribedCharacteristics.Add(ch);
                    Console.WriteLine($"  -> Successfully subscribed to characteristic: {ch.Uuid}");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"  -> Failed to subscribe to characteristic {ch.Uuid}: {ex.Message}");
            }
        }

        private void OnCharacteristicValueChanged(GattCharacteristic sender, GattValueChangedEventArgs args)
        {
            var reader = DataReader.FromBuffer(args.CharacteristicValue);
            byte[] bytes = new byte[args.CharacteristicValue.Length];
            reader.ReadBytes(bytes);

            if (sender.Uuid == BatteryCharUuid && bytes.Length > 0)
            {
                BatteryLevel = bytes[0];
                Console.WriteLine($"[BAS 0x2A19] Battery updated: {BatteryLevel}%");
                return;
            }
            if (bytes.Length >= 4 && bytes[0] != 0xAA && bytes[0] != 0x55 && bytes[0] != 0x77)
            {
                string ascii = System.Text.Encoding.UTF8.GetString(bytes).Trim('\0', ' ', '\r', '\n');
                if (ascii.StartsWith("battery:", StringComparison.OrdinalIgnoreCase) &&
                    int.TryParse(ascii.Substring(8).Trim(), out int batVal))
                {
                    BatteryLevel = batVal;
                    Console.WriteLine($"[ASCII] Battery updated: {BatteryLevel}%");
                }
                else if (ascii.StartsWith("sn:", StringComparison.OrdinalIgnoreCase))
                {
                    string snVal = ascii.Substring(3).Trim();
                    if (!string.IsNullOrEmpty(snVal))
                    {
                        DeviceSn = snVal;
                        Console.WriteLine($"[ASCII] Serial updated: {DeviceSn}");
                    }
                }
            }
            _onDataReceived?.Invoke(bytes);
        }

        public void Disconnect()
        {
            foreach (var ch in _subscribedCharacteristics)
            {
                try
                {
                    ch.ValueChanged -= OnCharacteristicValueChanged;
                }
                catch { }
            }
            _subscribedCharacteristics.Clear();
            _writeCharacteristic = null;
            _isExactWriteBound = false;

            if (_currentDevice != null)
            {
                _currentDevice.Dispose();
                _currentDevice = null;
            }
            Console.WriteLine("[BLE] Bluetooth connection closed and resources released.");
        }

        /// <summary>
        /// Sends ASCII command to hardware (e.g. mems_on:1\n, eeg_data_rate:512\n)
        /// </summary>
        public async Task<bool> SendCommandAsync(string command)
        {
            if (_writeCharacteristic == null) return false;
            try
            {
                var writer = new DataWriter();
                writer.WriteString(command);
                var status = await _writeCharacteristic.WriteValueAsync(writer.DetachBuffer());
                return status == GattCommunicationStatus.Success;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[BLE] Command transmission failed: {ex.Message}");
                return false;
            }
        }

        /// <summary>
        /// Sends raw binary command packet (e.g. NeuroSky ignition packet new byte[] { 0x02, 0x15, 0x17 })
        /// </summary>
        public async Task<bool> SendBytesAsync(byte[] bytes)
        {
            if (_writeCharacteristic == null) return false;
            try
            {
                var writer = new DataWriter();
                writer.WriteBytes(bytes);
                var status = await _writeCharacteristic.WriteValueAsync(writer.DetachBuffer());
                return status == GattCommunicationStatus.Success;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[BLE] Binary packet transmission failed: {ex.Message}");
                return false;
            }
        }
    }
}
