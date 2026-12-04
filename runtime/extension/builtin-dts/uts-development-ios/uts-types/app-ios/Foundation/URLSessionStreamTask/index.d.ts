import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A URL session task that is stream-based.
 */
export class URLSessionStreamTask extends Foundation.URLSessionTask{
    /**
     * Asynchronously reads a number of bytes from the stream, and calls a handler upon completion.
     * @paramLabel ofMinLength
     * @paramLabel maxLength
     * @paramLabel timeout
     * @paramLabel completionHandler
     */
    readData(ofMinLength: Swift.Int, maxLength: Swift.Int, timeout: Swift.Double, completionHandler: (param0: [Foundation.Data, Swift.Bool, Error])=> void): void;
    /**
     * Asynchronously reads a number of bytes from the stream, and calls a handler upon completion.
     * @paramLabel ofMinLength
     * @paramLabel maxLength
     * @paramLabel timeout
     */
    readData(ofMinLength: Swift.Int, maxLength: Swift.Int, timeout: Swift.Double): [Foundation.Data, Swift.Bool];
    /**
     * Asynchronously writes the specified data to the stream, and calls a handler upon completion.
     * @paramLabel _
     * @paramLabel timeout
     * @paramLabel completionHandler
     */
    write(param1: Foundation.Data, timeout: Swift.Double, completionHandler: (param0: (Error))=> void): void;
    /**
     * Asynchronously writes the specified data to the stream, and calls a handler upon completion.
     * @paramLabel _
     * @paramLabel timeout
     */
    write(param1: Foundation.Data, timeout: Swift.Double): void;
    /**
     * Completes any already enqueued reads and writes, and then invokes the 
 delegate message.
     */
    captureStreams(): void;
    /**
     * Completes any enqueued reads and writes, and then closes the write side of the underlying socket.
     */
    closeWrite(): void;
    /**
     * Completes any enqueued reads and writes, and then closes the read side of the underlying socket.
     */
    closeRead(): void;
    /**
     * Completes any enqueued reads and writes, and establishes a secure connection.
     */
    startSecureConnection(): void;
    /**
     * Completes any enqueued reads and writes, and closes the secure connection.
     */
    stopSecureConnection(): void;
    constructor();
    static new(): URLSessionStreamTask;
}