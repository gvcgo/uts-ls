import * as Combine from 'Combine';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Timer{
    /**
     * A publisher that repeatedly emits the current date on a given interval.
     */
    export class TimerPublisher{
        interval: Swift.Double
        tolerance: Swift.Double
        runLoop: Foundation.RunLoop
        mode: Foundation.RunLoop.Mode
        options: Foundation.RunLoop.SchedulerOptions
        /**
         * Creates a publisher that repeatedly emits the current date on the given interval.
         * @paramLabel interval
         * @paramLabel tolerance
         * @paramLabel runLoop
         * @paramLabel mode
         * @paramLabel options
         */
        constructor(interval: Swift.Double, tolerance: Swift.Double, runLoop: Foundation.RunLoop, mode: Foundation.RunLoop.Mode, options: Foundation.RunLoop.SchedulerOptions);
        connect(): Combine.Cancellable;
        /**
         * @paramLabel subscriber
         */
        receive<S>(subscriber: S): void;
    }
}