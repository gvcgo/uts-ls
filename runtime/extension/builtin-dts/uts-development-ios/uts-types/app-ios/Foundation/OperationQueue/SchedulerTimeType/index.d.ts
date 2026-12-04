export * from "./Stride"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace OperationQueue{
    /**
     * The scheduler time type the operation queue uses.
     */
    export class SchedulerTimeType{
        /**
         * The date this type represents.
         */
        date: Foundation.Date
        /**
         * Creates a scheduler time type using data in an unarchiver.
         * @paramLabel _
         */
        constructor(param1: Foundation.Date);
        /**
         * The distance to another operation queue scheduler time.
         * @paramLabel to
         */
        distance(to: Foundation.OperationQueue.SchedulerTimeType): Foundation.OperationQueue.SchedulerTimeType.Stride;
        /**
         * Calculates an operation queue scheduler time by advancing the scheduler time type’s date by the given interval.
         * @paramLabel by
         */
        advanced(by: Foundation.OperationQueue.SchedulerTimeType.Stride): Foundation.OperationQueue.SchedulerTimeType;
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes a scheduler time type to an archiver.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * Creates a scheduler time type using data in an unarchiver.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}