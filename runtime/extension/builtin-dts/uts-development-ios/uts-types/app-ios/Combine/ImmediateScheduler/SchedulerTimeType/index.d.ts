export * from "./Stride"

import * as Combine from 'Combine';

export namespace ImmediateScheduler{
    /**
     * The time type used by the immediate scheduler.
     */
    export class SchedulerTimeType{
        /**
         * Returns the distance to another immediate scheduler time; this distance is always 
 in the context of an immediate scheduler.
         * @paramLabel to
         */
        distance(to: Combine.ImmediateScheduler.SchedulerTimeType): Combine.ImmediateScheduler.SchedulerTimeType.Stride;
        /**
         * Advances the time by the specified amount; this is meaningless in the context of an immediate scheduler.
         * @paramLabel by
         */
        advanced(by: Combine.ImmediateScheduler.SchedulerTimeType.Stride): Combine.ImmediateScheduler.SchedulerTimeType;
    }
}