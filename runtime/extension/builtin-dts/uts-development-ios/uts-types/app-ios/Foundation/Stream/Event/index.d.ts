import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Stream{
    /**
     * Describes the constants that may be sent to the delegate as a bit field in the second parameter of 
 to specify the kind of stream event.
     */
    export class Event{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The open has completed successfully.
         */
        static openCompleted: Foundation.Stream.Event
        /**
         * The stream has bytes to be read. 
         */
        static hasBytesAvailable: Foundation.Stream.Event
        /**
         * The stream can accept bytes for writing.
         */
        static hasSpaceAvailable: Foundation.Stream.Event
        /**
         * An error has occurred on the stream.
         */
        static errorOccurred: Foundation.Stream.Event
        /**
         * The end of the stream has been reached.
         */
        static endEncountered: Foundation.Stream.Event
    }
}