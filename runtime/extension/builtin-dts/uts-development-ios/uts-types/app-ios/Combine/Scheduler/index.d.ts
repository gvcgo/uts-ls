import * as Combine from 'Combine';
import * as Self from 'Self';

export interface Scheduler<Self.SchedulerTimeType, Self.SchedulerTimeType.Stride>{
    /**
     * This scheduler’s definition of the current moment in time.
     */
    now: Self.SchedulerTimeType
    /**
     * The minimum tolerance allowed by the scheduler.
     */
    minimumTolerance: Self.SchedulerTimeType.Stride
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel options
     * @paramLabel _
     */
    schedule<Scheduler>(options: Self.SchedulerOptions, param2: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule<Scheduler>(after: Self.SchedulerTimeType, tolerance: Self.SchedulerTimeType.Stride, options: Self.SchedulerOptions, param4: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel interval
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule<Scheduler>(after: Self.SchedulerTimeType, interval: Self.SchedulerTimeType.Stride, tolerance: Self.SchedulerTimeType.Stride, options: Self.SchedulerOptions, param5: (param0: void)=> void): Combine.Cancellable;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel _
     */
    schedule<Scheduler>(after: Self.SchedulerTimeType, param2: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel _
     */
    schedule<Scheduler>(param1: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel tolerance
     * @paramLabel _
     */
    schedule<Scheduler>(after: Self.SchedulerTimeType, tolerance: Self.SchedulerTimeType.Stride, param3: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel interval
     * @paramLabel tolerance
     * @paramLabel _
     */
    schedule<Scheduler>(after: Self.SchedulerTimeType, interval: Self.SchedulerTimeType.Stride, tolerance: Self.SchedulerTimeType.Stride, param4: (param0: void)=> void): Combine.Cancellable;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel interval
     * @paramLabel _
     */
    schedule<Scheduler>(after: Self.SchedulerTimeType, interval: Self.SchedulerTimeType.Stride, param3: (param0: void)=> void): Combine.Cancellable;
}