import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace RunLoop{
    export namespace SchedulerTimeType{
        /**
         * The interval by which run loop times advance.
         */
        export class Stride{
            /**
             * The value of this time interval in seconds.
             */
            magnitude: Swift.Double
            /**
             * The value of this time interval in seconds.
             */
            timeInterval: Swift.Double
            /**
             * Creates a run loop scheduler time interval with data from an unarchiver.
             * @paramLabel integerLiteral
             */
            constructor(integerLiteral: Swift.Double);
            /**
             * Creates a run loop scheduler time interval with data from an unarchiver.
             * @paramLabel floatLiteral
             */
            constructor(floatLiteral: Swift.Double);
            /**
             * Creates a run loop scheduler time interval with data from an unarchiver.
             * @paramLabel _
             */
            constructor(param1: Swift.Double);
            /**
             * Creates a run loop scheduler time interval with data from an unarchiver.
             * @paramLabel exactly
             */
            constructor<T>(exactly: T);
            /**
             * Converts the specified number of seconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static seconds(param1: Swift.Int): Foundation.RunLoop.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of seconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static seconds(param1: Swift.Double): Foundation.RunLoop.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of milliseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static milliseconds(param1: Swift.Int): Foundation.RunLoop.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of microseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static microseconds(param1: Swift.Int): Foundation.RunLoop.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of nanoseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static nanoseconds(param1: Swift.Int): Foundation.RunLoop.SchedulerTimeType.Stride;
            /**
             * Encodes the run loop schedule time interval into the given encoder.
             * @paramLabel to
             */
            encode(to: Swift.Encoder): void;
            /**
             * Creates a run loop scheduler time interval with data from an unarchiver.
             * @paramLabel from
             */
            constructor(from: Swift.Decoder);
        }
    }
}