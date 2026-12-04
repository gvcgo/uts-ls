export * from "./TimerPublisher"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A timer that fires after a certain time interval has elapsed, sending a specified message to a target object.
 */
export class Timer extends ObjectiveC.NSObject{
    /**
     * Initializes a timer using the specified object and selector. 
     * @paramLabel timeInterval
     * @paramLabel invocation
     * @paramLabel repeats
     */
    constructor(timeInterval: Swift.Double, invocation: Foundation.NSInvocation, repeats: Swift.Bool);
    /**
     * Creates a new timer and schedules it on the current run loop in the default mode.
     * @paramLabel timeInterval
     * @paramLabel invocation
     * @paramLabel repeats
     */
    static scheduledTimer(timeInterval: Swift.Double, invocation: Foundation.NSInvocation, repeats: Swift.Bool): Foundation.Timer;
    /**
     * Initializes a timer using the specified object and selector. 
     * @paramLabel timeInterval
     * @paramLabel target
     * @paramLabel selector
     * @paramLabel userInfo
     * @paramLabel repeats
     */
    constructor(timeInterval: Swift.Double, target: any, selector: ObjectiveC.Selector, userInfo: any, repeats: Swift.Bool);
    /**
     * Creates a new timer and schedules it on the current run loop in the default mode.
     * @paramLabel timeInterval
     * @paramLabel target
     * @paramLabel selector
     * @paramLabel userInfo
     * @paramLabel repeats
     */
    static scheduledTimer(timeInterval: Swift.Double, target: any, selector: ObjectiveC.Selector, userInfo: any, repeats: Swift.Bool): Foundation.Timer;
    /**
     * Initializes a timer using the specified object and selector. 
     * @paramLabel timeInterval
     * @paramLabel repeats
     * @paramLabel block
     */
    constructor(timeInterval: Swift.Double, repeats: Swift.Bool, block: (param0: (Foundation.Timer))=> void);
    /**
     * Creates a new timer and schedules it on the current run loop in the default mode.
     * @paramLabel withTimeInterval
     * @paramLabel repeats
     * @paramLabel block
     */
    static scheduledTimer(withTimeInterval: Swift.Double, repeats: Swift.Bool, block: (param0: (Foundation.Timer))=> void): Foundation.Timer;
    /**
     * Initializes a timer using the specified object and selector. 
     * @paramLabel fire
     * @paramLabel interval
     * @paramLabel repeats
     * @paramLabel block
     */
    constructor(fire: Foundation.Date, interval: Swift.Double, repeats: Swift.Bool, block: (param0: (Foundation.Timer))=> void);
    /**
     * Initializes a timer using the specified object and selector. 
     * @paramLabel fireAt
     * @paramLabel interval
     * @paramLabel target
     * @paramLabel selector
     * @paramLabel userInfo
     * @paramLabel repeats
     */
    constructor(fireAt: Foundation.Date, interval: Swift.Double, target: any, selector: ObjectiveC.Selector, userInfo: any, repeats: Swift.Bool);
    /**
     * Causes the timer's message to be sent to its target.
     */
    fire(): void;
    /**
     * The date at which the timer will fire.
     */
    fireDate: Foundation.Date
    /**
     * The timer’s time interval, in seconds.
     */
    timeInterval: Swift.Double
    /**
     * The amount of time after the scheduled fire date that the timer may fire.
     */
    tolerance: Swift.Double
    /**
     * Stops the timer from ever firing again and requests its removal from its run loop.
     */
    invalidate(): void;
    /**
     * A Boolean value that indicates whether the timer is currently valid.
     */
    isValid: Swift.Bool
    /**
     * The receiver's 
 object.
     */
    userInfo: any
    /**
     * Initializes a timer using the specified object and selector. 
     */
    constructor();
    /**
     * Returns a publisher that repeatedly emits the current date on the given interval.
     * @paramLabel every
     * @paramLabel tolerance
     * @paramLabel on
     * @paramLabel in
     * @paramLabel options
     */
    static publish(every: Swift.Double, tolerance: Swift.Double, on: Foundation.RunLoop, _in: Foundation.RunLoop.Mode, options: Foundation.RunLoop.SchedulerOptions): Foundation.Timer.TimerPublisher;
}