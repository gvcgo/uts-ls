export * from "./SchedulerTimeType"

import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A scheduler for performing synchronous actions.
 */
export class ImmediateScheduler{
    /**
     * The shared instance of the immediate scheduler.
     */
    static shared: Combine.ImmediateScheduler
    /**
     * Performs the action at some time after the specified date.
     * @paramLabel options
     * @paramLabel _
     */
    schedule(options: Swift.Never, param2: (param0: void)=> void): void;
    /**
     * The immediate scheduler’s definition of the current moment in time.
     */
    now: Combine.ImmediateScheduler.SchedulerTimeType
    /**
     * The minimum tolerance allowed by the immediate scheduler.
     */
    minimumTolerance: Combine.ImmediateScheduler.SchedulerTimeType.Stride
    /**
     * Performs the action at some time after the specified date.
     * @paramLabel after
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule(after: Combine.ImmediateScheduler.SchedulerTimeType, tolerance: Combine.ImmediateScheduler.SchedulerTimeType.Stride, options: Swift.Never, param4: (param0: void)=> void): void;
    /**
     * Performs the action at some time after the specified date.
     * @paramLabel after
     * @paramLabel interval
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule(after: Combine.ImmediateScheduler.SchedulerTimeType, interval: Combine.ImmediateScheduler.SchedulerTimeType.Stride, tolerance: Combine.ImmediateScheduler.SchedulerTimeType.Stride, options: Swift.Never, param5: (param0: void)=> void): Combine.Cancellable;
}