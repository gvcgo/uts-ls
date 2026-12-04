export * from "./Stride"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace RunLoop{
    /**
     * The scheduler time type that the run loop uses.
     */
    export class SchedulerTimeType{
        /**
         * The date this type represents.
         */
        date: Foundation.Date
        /**
         * Creates a run loop scheduler time with data from an unarchiver.
         * @paramLabel _
         */
        constructor(param1: Foundation.Date);
        /**
         * Returns the distance to another run loop scheduler time.
         * @paramLabel to
         */
        distance(to: Foundation.RunLoop.SchedulerTimeType): Foundation.RunLoop.SchedulerTimeType.Stride;
        /**
         * Returns a run loop scheduler time calculated by advancing this instance’s time by the given interval.
         * @paramLabel by
         */
        advanced(by: Foundation.RunLoop.SchedulerTimeType.Stride): Foundation.RunLoop.SchedulerTimeType;
        /**
         * Hashes the essential components of the run loop schedule time by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes the run loop schedule time into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * The computed hash value of the run loop scheduler time.
         */
        hashValue: Swift.Int
        /**
         * Creates a run loop scheduler time with data from an unarchiver.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}