import * as Combine from 'Combine';
import * as Swift from 'Swift';

export interface SchedulerTimeIntervalConvertible{
    /**
     * Converts the specified number of seconds into an instance of this scheduler time type.
     * @paramLabel _
     */
    /**
     * Converts the specified number of seconds into an instance of this scheduler time type.
     * @paramLabel _
     */
    /**
     * Converts the specified number of milliseconds into an instance of this scheduler time type.
     * @paramLabel _
     */
    /**
     * Converts the specified number of microseconds into an instance of this scheduler time type.
     * @paramLabel _
     */
    /**
     * Converts the specified number of nanoseconds into an instance of this scheduler time type.
     * @paramLabel _
     */
}

export namespace SchedulerTimeIntervalConvertible{
    export function seconds<SchedulerTimeIntervalConvertible>(param1: Swift.Int): SchedulerTimeIntervalConvertible;
    export function seconds<SchedulerTimeIntervalConvertible>(param1: Swift.Double): SchedulerTimeIntervalConvertible;
    export function milliseconds<SchedulerTimeIntervalConvertible>(param1: Swift.Int): SchedulerTimeIntervalConvertible;
    export function microseconds<SchedulerTimeIntervalConvertible>(param1: Swift.Int): SchedulerTimeIntervalConvertible;
    export function nanoseconds<SchedulerTimeIntervalConvertible>(param1: Swift.Int): SchedulerTimeIntervalConvertible;
}