import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A remote peripheral device.
 */
export class CBPeripheral extends CoreBluetooth.CBPeer{
    /**
     * The delegate object specified to receive peripheral events.
     */
    delegate: CoreBluetooth.CBPeripheralDelegate
    /**
     * The name of the peripheral.
     */
    name: Swift.String
    /**
     * The Received Signal Strength Indicator (RSSI), in decibels, of the peripheral.
     */
    rssi: Foundation.NSNumber
    /**
     * The connection state of the peripheral.
     */
    state: CoreBluetooth.CBPeripheralState
    /**
     * A list of a peripheral’s discovered services.
     */
    services: CoreBluetooth.CBService[]
    /**
     * A Boolean value that indicates whether the remote device can send a write without a response.
     */
    canSendWriteWithoutResponse: Swift.Bool
    /**
     * A Boolean value that indicates if the remote device has authorization to receive data over ANCS protocol.
     */
    ancsAuthorized: Swift.Bool
    /**
     * Retrieves the current RSSI value for the peripheral while connected to the central manager.
     */
    readRSSI(): void;
    /**
     * Discovers the specified services of the peripheral.
     * @paramLabel _
     */
    discoverServices(param1: CoreBluetooth.CBUUID[]): void;
    /**
     * Discovers the specified included services of a previously-discovered service.
     * @paramLabel _
     * @paramLabel for
     */
    discoverIncludedServices(param1: CoreBluetooth.CBUUID[], _for: CoreBluetooth.CBService): void;
    /**
     * Discovers the specified characteristics of a service.
     * @paramLabel _
     * @paramLabel for
     */
    discoverCharacteristics(param1: CoreBluetooth.CBUUID[], _for: CoreBluetooth.CBService): void;
    /**
     * Retrieves the value of a specified characteristic descriptor.
     * @paramLabel for
     */
    readValue(_for: CoreBluetooth.CBCharacteristic): void;
    /**
     * The maximum amount of data, in bytes, you can send to a characteristic in a single write type.
     * @paramLabel for
     */
    maximumWriteValueLength(_for: CoreBluetooth.CBCharacteristicWriteType): Swift.Int;
    /**
     * Writes the value of a characteristic descriptor.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel type
     */
    writeValue(param1: Foundation.Data, _for: CoreBluetooth.CBCharacteristic, type: CoreBluetooth.CBCharacteristicWriteType): void;
    /**
     * Sets notifications or indications for the value of a specified characteristic.
     * @paramLabel _
     * @paramLabel for
     */
    setNotifyValue(param1: Swift.Bool, _for: CoreBluetooth.CBCharacteristic): void;
    /**
     * Discovers the descriptors of a characteristic.
     * @paramLabel for
     */
    discoverDescriptors(_for: CoreBluetooth.CBCharacteristic): void;
    /**
     * Retrieves the value of a specified characteristic descriptor.
     * @paramLabel for
     */
    readValue(_for: CoreBluetooth.CBDescriptor): void;
    /**
     * Writes the value of a characteristic descriptor.
     * @paramLabel _
     * @paramLabel for
     */
    writeValue(param1: Foundation.Data, _for: CoreBluetooth.CBDescriptor): void;
    /**
     * Attempts to open an L2CAP channel to the peripheral using the supplied Protocol/Service Multiplexer (PSM).
     * @paramLabel _
     */
    openL2CAPChannel(param1: Swift.UInt16): void;
}