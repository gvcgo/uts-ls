import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a universally unique value that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSUUID extends ObjectiveC.NSObject{
    /**
     * Initializes a new UUID with the given bytes.
     */
    constructor();
    /**
     * Initializes a new UUID with the given bytes.
     * @paramLabel uuidString
     */
    constructor(uuidString: Swift.String);
    /**
     * Initializes a new UUID with the given bytes.
     * @paramLabel uuidBytes
     */
    constructor(uuidBytes: Swift.UnsafePointer<Swift.UInt8>);
    /**
     * Returns the UUID as bytes.
     * @paramLabel _
     */
    getBytes(param1: Swift.UnsafeMutablePointer<Swift.UInt8>): void;
    /**
     * @paramLabel _
     */
    compare(param1: Foundation.UUID): Foundation.ComparisonResult;
    /**
     * The UUID as a string.
     */
    uuidString: Swift.String
}