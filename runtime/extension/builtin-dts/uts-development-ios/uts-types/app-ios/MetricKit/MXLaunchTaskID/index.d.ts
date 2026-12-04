import * as Swift from 'Swift';
import * as MetricKit from 'MetricKit';

/**
 * The task identifier to track launch measurements.
 */
export class MXLaunchTaskID{
    /**
     * Creates a task identifer from a string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a task identifer from a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
}