export * from "./SchedulerOptions"
export * from "./SchedulerTimeType"
export * from "./Mode"

import * as Combine from 'Combine';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';

/**
 * The programmatic interface to objects that manage input sources.
 */
export class RunLoop extends ObjectiveC.NSObject{
    /**
     * Returns the run loop for the current thread.
     */
    static current: Foundation.RunLoop
    /**
     * Returns the run loop of the main thread.
     */
    static main: Foundation.RunLoop
    /**
     * The receiver's current input mode.
     */
    currentMode: Foundation.RunLoop.Mode
    /**
     * Returns the receiver's underlying 
 object.
     */
    getCFRunLoop(): CoreFoundation.CFRunLoop;
    /**
     * Adds a port as an input source to the specified mode of the run loop.
     * @paramLabel _
     * @paramLabel forMode
     */
    add(param1: Foundation.Timer, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Adds a port as an input source to the specified mode of the run loop.
     * @paramLabel _
     * @paramLabel forMode
     */
    add(param1: Foundation.Port, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes a port from the specified input mode of the run loop.
     * @paramLabel _
     * @paramLabel forMode
     */
    remove(param1: Foundation.Port, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Performs one pass through the run loop in the specified mode and returns the date at which the next timer is scheduled to fire.
     * @paramLabel forMode
     */
    limitDate(forMode: Foundation.RunLoop.Mode): Foundation.Date;
    /**
     * Runs the loop once or until the specified date, accepting input only for the specified mode.
     * @paramLabel forMode
     * @paramLabel before
     */
    acceptInput(forMode: Foundation.RunLoop.Mode, before: Foundation.Date): void;
    constructor();
    /**
     * Runs the loop until the specified date, during which time it processes data from all attached input sources.
     */
    run(): void;
    /**
     * Runs the loop until the specified date, during which time it processes data from all attached input sources.
     * @paramLabel until
     */
    run(until: Foundation.Date): void;
    /**
     * Runs the loop until the specified date, during which time it processes data from all attached input sources.
     * @paramLabel mode
     * @paramLabel before
     */
    run(mode: Foundation.RunLoop.Mode, before: Foundation.Date): Swift.Bool;
    /**
     * Schedules the sending of a message on the receiver.
     * @paramLabel inModes
     * @paramLabel block
     */
    perform(inModes: Foundation.RunLoop.Mode[], block: (param0: void)=> void): void;
    /**
     * Schedules the sending of a message on the receiver.
     * @paramLabel _
     */
    perform(param1: (param0: void)=> void): void;
    /**
     * Schedules the sending of a message on the receiver.
     * @paramLabel _
     * @paramLabel target
     * @paramLabel argument
     * @paramLabel order
     * @paramLabel modes
     */
    perform(param1: ObjectiveC.Selector, target: any, argument: any, order: Swift.Int, modes: Foundation.RunLoop.Mode[]): void;
    /**
     * Cancels the sending of a previously scheduled message.
     * @paramLabel _
     * @paramLabel target
     * @paramLabel argument
     */
    cancelPerform(param1: ObjectiveC.Selector, target: any, argument: any): void;
    /**
     * Cancels all outstanding ordered performs scheduled with a given target.
     * @paramLabel withTarget
     */
    cancelPerformSelectors(withTarget: any): void;
    /**
     * Performs the action at some time after the specified date, at the specified frequency, using the specified tolerance and options.
     * @paramLabel options
     * @paramLabel _
     */
    schedule(options: Foundation.RunLoop.SchedulerOptions, param2: (param0: void)=> void): void;
    /**
     * Performs the action at some time after the specified date, at the specified frequency, using the specified tolerance and options.
     * @paramLabel after
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule(after: Foundation.RunLoop.SchedulerTimeType, tolerance: Foundation.RunLoop.SchedulerTimeType.Stride, options: Foundation.RunLoop.SchedulerOptions, param4: (param0: void)=> void): void;
    /**
     * Performs the action at some time after the specified date, at the specified frequency, using the specified tolerance and options.
     * @paramLabel after
     * @paramLabel interval
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule(after: Foundation.RunLoop.SchedulerTimeType, interval: Foundation.RunLoop.SchedulerTimeType.Stride, tolerance: Foundation.RunLoop.SchedulerTimeType.Stride, options: Foundation.RunLoop.SchedulerOptions, param5: (param0: void)=> void): Combine.Cancellable;
    /**
     * The run loop scheduler’s definition of the current moment in time.
     */
    now: Foundation.RunLoop.SchedulerTimeType
    /**
     * The minimum tolerance the run loop scheduler allows.
     */
    minimumTolerance: Foundation.RunLoop.SchedulerTimeType.Stride
}