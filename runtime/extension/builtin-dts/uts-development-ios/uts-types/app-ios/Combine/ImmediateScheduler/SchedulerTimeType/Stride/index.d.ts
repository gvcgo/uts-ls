import * as Combine from 'Combine';
import * as Swift from 'Swift';

export namespace ImmediateScheduler{
    export namespace SchedulerTimeType{
        /**
         * The increment by which the immediate scheduler counts time.
         */
        export class Stride{
            /**
             * The value of this time interval in seconds.
             */
            magnitude: Swift.Int
            /**
             * Creates an immediate scheduler time interval from an integer seconds value.
             * @paramLabel _
             */
            constructor(param1: Swift.Int);
            /**
             * Creates an immediate scheduler time interval from an integer seconds value.
             * @paramLabel integerLiteral
             */
            constructor(integerLiteral: Swift.Int);
            /**
             * Creates an immediate scheduler time interval from an integer seconds value.
             * @paramLabel floatLiteral
             */
            constructor(floatLiteral: Swift.Double);
            /**
             * Creates an immediate scheduler time interval from an integer seconds value.
             * @paramLabel exactly
             */
            constructor<T>(exactly: T);
            /**
             * Converts the specified number of seconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static seconds(param1: Swift.Int): Combine.ImmediateScheduler.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of seconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static seconds(param1: Swift.Double): Combine.ImmediateScheduler.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of milliseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static milliseconds(param1: Swift.Int): Combine.ImmediateScheduler.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of microseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static microseconds(param1: Swift.Int): Combine.ImmediateScheduler.SchedulerTimeType.Stride;
            /**
             * Converts the specified number of nanoseconds into an instance of this scheduler time type.
             * @paramLabel _
             */
            static nanoseconds(param1: Swift.Int): Combine.ImmediateScheduler.SchedulerTimeType.Stride;
            /**
             * Encodes this value into the given encoder.
             * @paramLabel to
             */
            encode(to: Swift.Encoder): void;
            /**
             * Creates an immediate scheduler time interval from an integer seconds value.
             * @paramLabel from
             */
            constructor(from: Swift.Decoder);
        }
    }
}