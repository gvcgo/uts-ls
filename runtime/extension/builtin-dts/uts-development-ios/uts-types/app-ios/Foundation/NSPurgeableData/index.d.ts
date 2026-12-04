import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A mutable data object containing bytes that can be discarded when they're no longer needed.
 */
export class NSPurgeableData extends Foundation.NSMutableData{
    constructor();
    /**
     * @paramLabel bytes
     * @paramLabel length
     */
    constructor(bytes: Swift.UnsafeRawPointer, length: Swift.Int);
    /**
     * @paramLabel bytesNoCopy
     * @paramLabel length
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int);
    /**
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel freeWhenDone
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, freeWhenDone: Swift.Bool);
    /**
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
    /**
     * @paramLabel contentsOfFile
     * @paramLabel options
     */
    constructor(contentsOfFile: Swift.String, options: Foundation.NSData.ReadingOptions);
    /**
     * @paramLabel contentsOf
     * @paramLabel options
     */
    constructor(contentsOf: Foundation.URL, options: Foundation.NSData.ReadingOptions);
    /**
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Swift.String, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Foundation.Data, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * @paramLabel contentsOfMappedFile
     */
    constructor(contentsOfMappedFile: Swift.String);
    /**
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * @paramLabel length
     */
    constructor(length: Swift.Int);
}