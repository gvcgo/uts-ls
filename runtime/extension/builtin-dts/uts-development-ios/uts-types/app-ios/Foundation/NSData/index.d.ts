export * from "./CompressionAlgorithm"
export * from "./Base64DecodingOptions"
export * from "./Base64EncodingOptions"
export * from "./SearchOptions"
export * from "./WritingOptions"
export * from "./ReadingOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A static byte buffer that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSData extends ObjectiveC.NSObject{
    /**
     * The number of bytes contained by the data object.
     */
    length: Swift.Int
    /**
     * A pointer to the data object's contents.
     */
    bytes: Swift.UnsafeRawPointer
    /**
     * Initializes a data object with the given Base64 encoded string.
     */
    constructor();
    /**
     * A string that contains a hexadecimal representation of the data object’s contents in a property list format.
     */
    description: Swift.String
    /**
     * Copies a range of bytes from the data object into a given buffer.
     * @paramLabel _
     * @paramLabel length
     */
    getBytes(param1: Swift.UnsafeMutableRawPointer, length: Swift.Int): void;
    /**
     * Copies a range of bytes from the data object into a given buffer.
     * @paramLabel _
     * @paramLabel range
     */
    getBytes(param1: Swift.UnsafeMutableRawPointer, range: Foundation._NSRange): void;
    /**
     * Returns a Boolean value indicating whether this data object is the same as another.
     * @paramLabel to
     */
    isEqual(to: Foundation.Data): Swift.Bool;
    /**
     * Returns a new data object containing the data object's bytes that fall within the limits specified by a given range.
     * @paramLabel with
     */
    subdata(_with: Foundation._NSRange): Foundation.Data;
    /**
     * Writes the data object's bytes to the location specified by a given URL.
     * @paramLabel toFile
     * @paramLabel atomically
     */
    write(toFile: Swift.String, atomically: Swift.Bool): Swift.Bool;
    /**
     * Writes the data object's bytes to the location specified by a given URL.
     * @paramLabel to
     * @paramLabel atomically
     */
    write(to: Foundation.URL, atomically: Swift.Bool): Swift.Bool;
    /**
     * Writes the data object's bytes to the location specified by a given URL.
     * @paramLabel toFile
     * @paramLabel options
     */
    write(toFile: Swift.String, options: Foundation.NSData.WritingOptions): void;
    /**
     * Writes the data object's bytes to the location specified by a given URL.
     * @paramLabel to
     * @paramLabel options
     */
    write(to: Foundation.URL, options: Foundation.NSData.WritingOptions): void;
    /**
     * Finds and returns the range of the first occurrence of the given data, within the given range, subject to given options.
     * @paramLabel of
     * @paramLabel options
     * @paramLabel in
     */
    range(of: Foundation.Data, options: Foundation.NSData.SearchOptions, _in: Foundation._NSRange): Foundation._NSRange;
    /**
     * Enumerates each range of bytes in the data object using a block.
     * @paramLabel _
     */
    enumerateBytes(param1: (param0: [Swift.UnsafeRawPointer, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel bytes
     * @paramLabel length
     */
    constructor(bytes: Swift.UnsafeRawPointer, length: Swift.Int);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel freeWhenDone
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, freeWhenDone: Swift.Bool);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel contentsOfFile
     * @paramLabel options
     */
    constructor(contentsOfFile: Swift.String, options: Foundation.NSData.ReadingOptions);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel contentsOf
     * @paramLabel options
     */
    constructor(contentsOf: Foundation.URL, options: Foundation.NSData.ReadingOptions);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Swift.String, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * Creates a Base64 encoded string from the string using the given options.
     * @paramLabel options
     */
    base64EncodedString(options: Foundation.NSData.Base64EncodingOptions): Swift.String;
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Foundation.Data, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * Creates a Base64, UTF-8 encoded data object from the string using the given options.
     * @paramLabel options
     */
    base64EncodedData(options: Foundation.NSData.Base64EncodingOptions): Foundation.Data;
    /**
     * Returns a new data object by decompressing data object’s bytes.
     * @paramLabel using
     */
    decompressed(using: Foundation.NSData.CompressionAlgorithm): NSData;
    /**
     * Returns a new data object by compressing the data object’s bytes.
     * @paramLabel using
     */
    compressed(using: Foundation.NSData.CompressionAlgorithm): NSData;
    /**
     * Copies a range of bytes from the data object into a given buffer.
     * @paramLabel _
     */
    getBytes(param1: Swift.UnsafeMutableRawPointer): void;
    /**
     * Creates a data object from the mapped file at a given path.
     * @paramLabel _
     */
    static dataWithContentsOfMappedFile(param1: Swift.String): any;
    /**
     * Initializes a data object with the given Base64 encoded string.
     * @paramLabel contentsOfMappedFile
     */
    constructor(contentsOfMappedFile: Swift.String);
    startIndex: Swift.Int
    endIndex: Swift.Int
    /**
     * @paramLabel of
     * @paramLabel in
     */
    lastRange<D, R>(of: D, _in: R): Swift.Range<Swift.Int>;
    /**
     * @paramLabel of
     * @paramLabel in
     */
    firstRange<D, R>(of: D, _in: R): Swift.Range<Swift.Int>;
    regions: Foundation.Data[]
}