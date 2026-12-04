import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A dynamic byte buffer that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSMutableData extends Foundation.NSData{
    /**
     * A pointer to the data contained by the mutable data object.
     */
    mutableBytes: Swift.UnsafeMutableRawPointer
    /**
     * The number of bytes contained in the mutable data object.
     */
    length: Swift.Int
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     */
    constructor();
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel bytes
     * @paramLabel length
     */
    constructor(bytes: Swift.UnsafeRawPointer, length: Swift.Int);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel freeWhenDone
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, freeWhenDone: Swift.Bool);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel contentsOfFile
     * @paramLabel options
     */
    constructor(contentsOfFile: Swift.String, options: Foundation.NSData.ReadingOptions);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel contentsOf
     * @paramLabel options
     */
    constructor(contentsOf: Foundation.URL, options: Foundation.NSData.ReadingOptions);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Swift.String, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Foundation.Data, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel contentsOfMappedFile
     */
    constructor(contentsOfMappedFile: Swift.String);
    /**
     * Appends the content of another data object to the receiver.
     * @paramLabel _
     * @paramLabel length
     */
    append(param1: Swift.UnsafeRawPointer, length: Swift.Int): void;
    /**
     * Appends the content of another data object to the receiver.
     * @paramLabel _
     */
    append(param1: Foundation.Data): void;
    /**
     * Increases the length of the receiver by a given number of bytes.
     * @paramLabel by
     */
    increaseLength(by: Swift.Int): void;
    /**
     * Replaces with a given set of bytes a given range within the contents of the receiver.
     * @paramLabel in
     * @paramLabel withBytes
     */
    replaceBytes(_in: Foundation._NSRange, withBytes: Swift.UnsafeRawPointer): void;
    /**
     * Replaces with zeroes the contents of the receiver in a given range.
     * @paramLabel in
     */
    resetBytes(_in: Foundation._NSRange): void;
    /**
     * Replaces the entire contents of the receiver with the contents of another data object.
     * @paramLabel _
     */
    setData(param1: Foundation.Data): void;
    /**
     * Replaces with a given set of bytes a given range within the contents of the receiver.
     * @paramLabel in
     * @paramLabel withBytes
     * @paramLabel length
     */
    replaceBytes(_in: Foundation._NSRange, withBytes: Swift.UnsafeRawPointer, length: Swift.Int): void;
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Initializes and returns a mutable data object containing a given number of zeroed bytes.
     * @paramLabel length
     */
    constructor(length: Swift.Int);
    /**
     * Decompresses the data object’s bytes.
     * @paramLabel using
     */
    decompress(using: Foundation.NSData.CompressionAlgorithm): void;
    /**
     * Compresses the data object’s bytes using an algorithm that you specify.
     * @paramLabel using
     */
    compress(using: Foundation.NSData.CompressionAlgorithm): void;
}