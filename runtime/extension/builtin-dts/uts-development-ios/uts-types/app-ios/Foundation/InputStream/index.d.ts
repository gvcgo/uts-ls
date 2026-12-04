import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A stream that provides read-only stream functionality.
 */
export class InputStream extends Foundation.Stream{
    /**
     * Reads up to a given number of bytes into a given buffer.
     * @paramLabel _
     * @paramLabel maxLength
     */
    read(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, maxLength: Swift.Int): Swift.Int;
    /**
     * Returns by reference a pointer to a read buffer and, by reference, the number of bytes available, and returns a Boolean value that indicates whether the buffer is available.
     * @paramLabel _
     * @paramLabel length
     */
    getBuffer(param1: Swift.UnsafeMutablePointer, length: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Bool;
    /**
     * A Boolean value that indicates whether the receiver has bytes available to read.
     */
    hasBytesAvailable: Swift.Bool
    /**
     * Initializes and returns an 
 object that reads data from the file at a given URL.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Initializes and returns an 
 object that reads data from the file at a given URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes and returns an 
 object that reads data from the file at a given URL.
     */
    constructor();
    /**
     * Initializes and returns an 
 object that reads data from the file at a given URL.
     * @paramLabel fileAtPath
     */
    constructor(fileAtPath: Swift.String);
}