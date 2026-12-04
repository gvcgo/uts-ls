import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The number of steps the user has taken with the device. 
 */
export class CMStepCounter extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean indicating whether step-counting support is available on the current device.
     */
    static isStepCountingAvailable(): Swift.Bool;
    /**
     * Gathers and returns historical step count data for the specified time period.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel to
     * @paramLabel withHandler
     */
    queryStepCountStarting(from: Foundation.Date, to: Foundation.Date, to: Foundation.OperationQueue, withHandler: (param0: [Swift.Int, Error])=> void): void;
    /**
     * Starts the delivery of current step-counting data to your app.
     * @paramLabel to
     * @paramLabel updateOn
     * @paramLabel withHandler
     */
    startStepCountingUpdates(to: Foundation.OperationQueue, updateOn: Swift.Int, withHandler: (param0: [Swift.Int, Foundation.Date, Error])=> void): void;
    /**
     * Stops the delivery of step-counting updates to your app.
     */
    stopStepCountingUpdates(): void;
    constructor();
}