import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A request that uses the Attribute Protocol (ATT).
 */
export class CBATTRequest extends ObjectiveC.NSObject{
    /**
     * The remote central device that originated the request.
     */
    central: CoreBluetooth.CBCentral
    /**
     * The characteristic to read or write the value of.
     */
    characteristic: CoreBluetooth.CBCharacteristic
    /**
     * The zero-based index of the first byte for the read or write request.
     */
    offset: Swift.Int
    /**
     * The data that the central reads from or writes to the peripheral.
     */
    value: Foundation.Data
}