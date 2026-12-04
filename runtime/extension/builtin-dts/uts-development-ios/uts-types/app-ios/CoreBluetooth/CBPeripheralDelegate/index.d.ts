import * as Foundation from 'Foundation';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A protocol that provides updates on the use of a peripheral’s services.
 */
export interface CBPeripheralDelegate<CBPeripheralDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a peripheral’s name changed.
     * @paramLabel _
     */
    peripheralDidUpdateName<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didModifyServices
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didModifyServices: CoreBluetooth.CBService[]): void;
    /**
     * Tells the delegate that retrieving the value of the peripheral’s current Received Signal Strength Indicator (RSSI) succeeded.
     * @paramLabel _
     * @paramLabel error
     */
    peripheralDidUpdateRSSI<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didReadRSSI
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didReadRSSI: Foundation.NSNumber, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didDiscoverServices
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didDiscoverServices: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didDiscoverIncludedServicesFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didDiscoverIncludedServicesFor: CoreBluetooth.CBService, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didDiscoverCharacteristicsFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didDiscoverCharacteristicsFor: CoreBluetooth.CBService, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didUpdateValueFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didUpdateValueFor: CoreBluetooth.CBCharacteristic, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didWriteValueFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didWriteValueFor: CoreBluetooth.CBCharacteristic, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didUpdateNotificationStateFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didUpdateNotificationStateFor: CoreBluetooth.CBCharacteristic, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didDiscoverDescriptorsFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didDiscoverDescriptorsFor: CoreBluetooth.CBCharacteristic, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didUpdateValueFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didUpdateValueFor: CoreBluetooth.CBDescriptor, error: Error): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didWriteValueFor
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didWriteValueFor: CoreBluetooth.CBDescriptor, error: Error): void;
    /**
     * Tells the delegate that a peripheral is again ready to send characteristic updates.
     * @paramLabel toSendWriteWithoutResponse
     */
    peripheralIsReady<CBPeripheralDelegate>(toSendWriteWithoutResponse: CoreBluetooth.CBPeripheral): void;
    /**
     * Delivers the result of an attempt to open an L2CAP channel.
     * @paramLabel _
     * @paramLabel didOpen
     * @paramLabel error
     */
    peripheral<CBPeripheralDelegate>(param1: CoreBluetooth.CBPeripheral, didOpen: CoreBluetooth.CBL2CAPChannel, error: Error): void;
}