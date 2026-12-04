import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreBluetooth from 'CoreBluetooth';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A universally unique identifier, as defined by Bluetooth standards.
 */
export class CBUUID extends ObjectiveC.NSObject{
    /**
     * The data of the UUID.
     */
    data: Foundation.Data
    /**
     * The UUID represented as a string.
     */
    uuidString: Swift.String
    /**
     * Creates a Core Bluetooth UUID object from a Foundation UUID object.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Creates a Core Bluetooth UUID object from a Foundation UUID object.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Creates a Core Bluetooth UUID object from a Foundation UUID object.
     * @paramLabel cfuuid
     */
    constructor(cfuuid: CoreFoundation.CFUUID);
    /**
     * Creates a Core Bluetooth UUID object from a Foundation UUID object.
     * @paramLabel nsuuid
     */
    constructor(nsuuid: Foundation.UUID);
    /**
     * Creates a Core Bluetooth UUID object from a Foundation UUID object.
     */
    constructor();
}