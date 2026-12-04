import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * Values that represent the possible properties of a characteristic.
 */
export class CBCharacteristicProperties{
    /**
     * Creates a characteristic properties instance from the given raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A property that indicates the characteristic can broadcast its value using a characteristic configuration descriptor.
     */
    static broadcast: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates a peripheral can read the characteristic’s value.
     */
    static read: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates a peripheral can write the characteristic’s value, without a response to indicate that the write succeeded.
     */
    static writeWithoutResponse: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates a peripheral can write the characteristic’s value, with a response to indicate that the write succeeded.
     */
    static write: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates the peripheral permits notifications of the characteristic’s value, without a response from the central to indicate receipt of the notification.
     */
    static notify: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates the peripheral permits notifications of the characteristic’s value, with a response from the central to indicate receipt of the notification.
     */
    static indicate: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates the perhipheral allows signed writes of the characteristic’s value, without a response to indicate the write succeeded.
     */
    static authenticatedSignedWrites: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates the characteristic defines additional properties in the extended properties descriptor.
     */
    static extendedProperties: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates that only trusted devices can enable notifications of the characteristic’s value.
     */
    static notifyEncryptionRequired: CoreBluetooth.CBCharacteristicProperties
    /**
     * A property that indicates only trusted devices can enable indications of the characteristic’s value.
     */
    static indicateEncryptionRequired: CoreBluetooth.CBCharacteristicProperties
}