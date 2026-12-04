import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace OperationQueue{
    export namespace SchedulerTimeType{
        /**
         * The interval by which operation queue times advance.
         */
        export class Stride{
            /**
             * The value of this time interval, in seconds.
             */
            magnitude: Swift.Double
            /**
             * The value of this time interval, in seconds.
             */
            timeInterval: Swift.Double
            /**
             * Creates a scheduler time type stride using data in an unarchiver.
             * @paramLabel integerLiteral
             */
            constructor(integerLiteral: Swift.Double);
            /**
             * Creates a scheduler time type stride using data in an unarchiver.
             * @paramLabel floatLiteral
             */
            constructor(floatLiteral: Swift.Double);
            /**
             * Creates a scheduler time type stride using data in an unarchiver.
             * @paramLabel _
             */
            constructor(param1: Swift.Double);
            /**
             * Creates a scheduler time type stride using data in an unarchiver.
             * @paramLabel exactly
             */
            constructor<T>(exactly: T);
            /**
             * Converts the specified number of seconds, as a floating-point value, into an instance of this scheduler time type.
             * @paramLabel _
             */
            static seconds(param1: Swift.Int): Foundation.OperationQueue.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of seconds, as a floating-point value, into an instance of this scheduler time type.
             * @paramLabel _
             */
            static seconds(param1: Swift.Double): Foundation.OperationQueue.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of milliseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static milliseconds(param1: Swift.Int): Foundation.OperationQueue.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of microseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static microseconds(param1: Swift.Int): Foundation.OperationQueue.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of nanoseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static nanoseconds(param1: Swift.Int): Foundation.OperationQueue.SchedulerTimeType.Stride;
            /**
             * Encodes a scheduler time type stride to an archiver.
             * @paramLabel to
             */
            encode(to: Swift.Encoder): void;
            /**
             * Creates a scheduler time type stride using data in an unarchiver.
             * @paramLabel from
             */
            constructor(from: Swift.Decoder);
        }
    }
}