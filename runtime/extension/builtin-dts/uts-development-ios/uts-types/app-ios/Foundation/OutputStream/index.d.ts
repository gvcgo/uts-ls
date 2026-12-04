import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A stream that provides write-only stream functionality.
 */
export class OutputStream extends Foundation.Stream{
    /**
     * Writes the contents of a provided data buffer to the receiver.
     * @paramLabel _
     * @paramLabel maxLength
     */
    write(param1: Swift.UnsafePointer<Swift.UInt8>, maxLength: Swift.Int): Swift.Int;
    /**
     * A boolean value that indicates whether the receiver can be written to.
     */
    hasSpaceAvailable: Swift.Bool
    /**
     * Returns an initialized output stream for writing to a specified URL.
     * @paramLabel toMemory
     */
    constructor(toMemory: void);
    /**
     * Returns an initialized output stream for writing to a specified URL.
     * @paramLabel toBuffer
     * @paramLabel capacity
     */
    constructor(toBuffer: Swift.UnsafeMutablePointer<Swift.UInt8>, capacity: Swift.Int);
    /**
     * Returns an initialized output stream for writing to a specified URL.
     * @paramLabel url
     * @paramLabel append
     */
    constructor(url: Foundation.URL, append: Swift.Bool);
    /**
     * Returns an initialized output stream for writing to a specified URL.
     */
    constructor();
    /**
     * Returns an initialized output stream for writing to a specified URL.
     * @paramLabel toFileAtPath
     * @paramLabel append
     */
    constructor(toFileAtPath: Swift.String, append: Swift.Bool);
    /**
     * Creates and returns an initialized output stream that will write stream data to memory.
     */
    static toMemory(): OutputStream;
}