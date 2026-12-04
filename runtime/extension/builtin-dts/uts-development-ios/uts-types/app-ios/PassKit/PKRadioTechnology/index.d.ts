import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Constants that describe the type of wireless radio technology that a pass uses.
 */
export class PKRadioTechnology{
    /**
     * Creates a radio technology object of the specified type.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An identifier that indicates the near field communication (NFC) radio frequency communication technology.
     */
    static NFC: PassKit.PKRadioTechnology
    /**
     * An identifier that indicates the Bluetooth radio frequency communication technology.
     */
    static bluetooth: PassKit.PKRadioTechnology
}