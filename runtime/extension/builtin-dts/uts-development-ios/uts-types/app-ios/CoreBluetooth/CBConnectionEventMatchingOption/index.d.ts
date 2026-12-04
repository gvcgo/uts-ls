import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A set of options to use when registering for connection events.
 */
export class CBConnectionEventMatchingOption{
    /**
     * Creates a matching option from the provided raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An array that represents service identifiers to match.
     */
    static serviceUUIDs: CoreBluetooth.CBConnectionEventMatchingOption
    /**
     * An array of UUID objects that represents peripherals to match.
     */
    static peripheralUUIDs: CoreBluetooth.CBConnectionEventMatchingOption
}