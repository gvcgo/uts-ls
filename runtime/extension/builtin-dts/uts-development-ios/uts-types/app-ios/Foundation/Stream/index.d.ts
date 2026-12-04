export * from "./Event"
export * from "./Status"
export * from "./PropertyKey"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An abstract class representing a stream.
 */
export class Stream extends ObjectiveC.NSObject{
    /**
     * Opens the receiving stream.
     */
    open(): void;
    /**
     * Closes the receiver.
     */
    close(): void;
    /**
     * Sets the receiver’s delegate.
     */
    delegate: Foundation.StreamDelegate
    /**
     * Returns the receiver’s property for a given key.
     * @paramLabel forKey
     */
    property(forKey: Foundation.Stream.PropertyKey): any;
    /**
     * Attempts to set the value of a given property of the receiver and returns a Boolean value that indicates whether the value is accepted by the receiver.
     * @paramLabel _
     * @paramLabel forKey
     */
    setProperty(param1: any, forKey: Foundation.Stream.PropertyKey): Swift.Bool;
    /**
     * Schedules the receiver on a given run loop in a given mode.
     * @paramLabel in
     * @paramLabel forMode
     */
    schedule(_in: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes the receiver from a given run loop running in a given mode.
     * @paramLabel from
     * @paramLabel forMode
     */
    remove(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Returns the receiver’s status.
     */
    streamStatus: Foundation.Stream.Status
    /**
     * Returns an 
 object representing the stream error. 
     */
    streamError: Error
    constructor();
    /**
     * @paramLabel withName
     * @paramLabel port
     * @paramLabel inputStream
     * @paramLabel outputStream
     */
    static getStreamsToHost(withName: Swift.String, port: Swift.Int, inputStream: Swift.AutoreleasingUnsafeMutablePointer, outputStream: Swift.AutoreleasingUnsafeMutablePointer): void;
    /**
     * Creates and returns by reference a bound pair of input and output streams.
     * @paramLabel withBufferSize
     * @paramLabel inputStream
     * @paramLabel outputStream
     */
    static getBoundStreams(withBufferSize: Swift.Int, inputStream: Swift.AutoreleasingUnsafeMutablePointer, outputStream: Swift.AutoreleasingUnsafeMutablePointer): void;
}