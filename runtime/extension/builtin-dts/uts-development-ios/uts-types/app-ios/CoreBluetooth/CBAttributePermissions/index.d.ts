import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * Values that represent the read, write, and encryption permissions for a characteristic’s value.
 */
export class CBAttributePermissions{
    /**
     * Creates a permissions instance from the provided raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A permission that indicates a peripheral can read the attribute’s value.
     */
    static readable: CoreBluetooth.CBAttributePermissions
    /**
     * A permission that indicates a peripheral can write the attribute’s value.
     */
    static writeable: CoreBluetooth.CBAttributePermissions
    /**
     * A permission that indicates only trusted devices can read the attribute’s value.
     */
    static readEncryptionRequired: CoreBluetooth.CBAttributePermissions
    /**
     * A permission that indicates only trusted devices can write the attribute’s value.
     */
    static writeEncryptionRequired: CoreBluetooth.CBAttributePermissions
}