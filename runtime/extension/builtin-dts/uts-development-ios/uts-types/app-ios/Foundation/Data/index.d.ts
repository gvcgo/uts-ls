export * from "./Iterator"
export * from "./Deallocator"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A byte buffer in memory.
 */
export class Data{
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel bytes
     * @paramLabel count
     */
    constructor(bytes: Swift.UnsafeRawPointer, count: Swift.Int);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel buffer
     */
    constructor<SourceType>(buffer: Swift.UnsafeBufferPointer<SourceType>);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel buffer
     */
    constructor<SourceType>(buffer: Swift.UnsafeMutableBufferPointer<SourceType>);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor(repeating: Swift.UInt8, count: Swift.Int);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel count
     */
    constructor(count: Swift.Int);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     */
    constructor();
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel bytesNoCopy
     * @paramLabel count
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, count: Swift.Int, deallocator: Foundation.Data.Deallocator);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel contentsOf
     * @paramLabel options
     */
    constructor(contentsOf: Foundation.URL, options: Foundation.NSData.ReadingOptions);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Swift.String, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel base64Encoded
     * @paramLabel options
     */
    constructor(base64Encoded: Foundation.Data, options: Foundation.NSData.Base64DecodingOptions);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel referencing
     */
    constructor(referencing: Foundation.NSData);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel bytes
     */
    constructor<S>(bytes: S);
    /**
     * Prepares the collection to store the specified number of elements, when doing so is appropriate for the underlying type.
     * @paramLabel _
     */
    reserveCapacity(param1: Swift.Int): void;
    count: Swift.Int
    regions: Swift.CollectionOfOne<Foundation.Data>
    /**
     * @paramLabel _
     */
    withUnsafeBytes<ResultType, ContentType>(param1: (param0: (Swift.UnsafePointer<ContentType>))=> ResultType): ResultType;
    /**
     * @paramLabel _
     */
    withUnsafeBytes<ResultType>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> ResultType): ResultType;
    /**
     * @paramLabel _
     */
    withUnsafeMutableBytes<ResultType, ContentType>(param1: (param0: (Swift.UnsafeMutablePointer<ContentType>))=> ResultType): ResultType;
    /**
     * @paramLabel _
     */
    withUnsafeMutableBytes<ResultType>(param1: (param0: (Swift.UnsafeMutableRawBufferPointer))=> ResultType): ResultType;
    /**
     * Copies a subset of the contents of the data to memory.
     * @paramLabel to
     * @paramLabel count
     */
    copyBytes(to: Swift.UnsafeMutablePointer<Swift.UInt8>, count: Swift.Int): void;
    /**
     * Copies a subset of the contents of the data to memory.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes(to: Swift.UnsafeMutablePointer<Swift.UInt8>, from: Swift.Range<Swift.Int>): void;
    /**
     * Copies a subset of the contents of the data to memory.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes<DestinationType>(to: Swift.UnsafeMutableBufferPointer<DestinationType>, from: Swift.Range<Swift.Int>): Swift.Int;
    /**
     * Writes the contents of the data buffer to a location.
     * @paramLabel to
     * @paramLabel options
     */
    write(to: Foundation.URL, options: Foundation.NSData.WritingOptions): void;
    /**
     * Finds the range of the specified data as a subsequence of this data, if it exists.
     * @paramLabel of
     * @paramLabel options
     * @paramLabel in
     */
    range(of: Foundation.Data, options: Foundation.NSData.SearchOptions, _in: Swift.Range<Swift.Int>): Swift.Range<Swift.Int>;
    /**
     * Enumerates the contents of the data's buffer.
     * @paramLabel _
     */
    enumerateBytes(param1: (param0: [Swift.UnsafeBufferPointer<Swift.UInt8>, Swift.Int, Swift.Bool])=> void): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel _
     * @paramLabel count
     */
    append(param1: Swift.UnsafePointer<Swift.UInt8>, count: Swift.Int): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel _
     */
    append(param1: Foundation.Data): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel _
     */
    append<SourceType>(param1: Swift.UnsafeBufferPointer<SourceType>): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel contentsOf
     */
    append(contentsOf: Swift.UInt8[]): void;
    /**
     * Adds an element to the end of the collection.
     * @paramLabel contentsOf
     */
    append<S>(contentsOf: S): void;
    /**
     * Sets a region of the data buffer to 
.
     * @paramLabel in
     */
    resetBytes(_in: Swift.Range<Swift.Int>): void;
    /**
     * Replaces a region of bytes in the data with bytes from memory.
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange(param1: Swift.Range<Swift.Int>, _with: Foundation.Data): void;
    /**
     * Replaces a region of bytes in the data with bytes from memory.
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<SourceType>(param1: Swift.Range<Swift.Int>, _with: Swift.UnsafeBufferPointer<SourceType>): void;
    /**
     * Replaces a region of bytes in the data with bytes from memory.
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<ByteCollection>(param1: Swift.Range<Swift.Int>, _with: ByteCollection): void;
    /**
     * Replaces a region of bytes in the data with bytes from memory.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel count
     */
    replaceSubrange(param1: Swift.Range<Swift.Int>, _with: Swift.UnsafeRawPointer, count: Swift.Int): void;
    /**
     * Returns a new copy of the data in a specified range.
     * @paramLabel in
     */
    subdata(_in: Swift.Range<Swift.Int>): Foundation.Data;
    /**
     * Returns a Base-64 encoded string.
     * @paramLabel options
     */
    base64EncodedString(options: Foundation.NSData.Base64EncodingOptions): Swift.String;
    /**
     * Returns Base-64 encoded data.
     * @paramLabel options
     */
    base64EncodedData(options: Foundation.NSData.Base64EncodingOptions): Foundation.Data;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * Returns a new data buffer created by removing the given number of bytes from the front of the original buffer.
     * @paramLabel by
     */
    advanced(by: Swift.Int): Foundation.Data;
    /**
     * The beginning index into the data.
     */
    startIndex: Swift.Int
    /**
     * The end index into the data.
     */
    endIndex: Swift.Int
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel before
     */
    index(before: Swift.Int): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel after
     */
    index(after: Swift.Int): Swift.Int;
    indices: Swift.Range<Swift.Int>
    /**
     * Returns an iterator over the contents of the data.
     */
    makeIterator(): Foundation.Data.Iterator;
    /**
     * The hash value for the data.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the data.
     */
    description: Swift.String
    /**
     * A textual description the data suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the data.
     */
    customMirror: Swift.Mirror
    /**
     * Creates a data buffer with memory content without copying the bytes.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}