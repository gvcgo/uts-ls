import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace ProcessInfo{
    /**
     * Option flags used with 
 and 
.
     */
    export class ActivityOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt64);
        rawValue: Swift.UInt64
        /**
         * A flag to require the screen to stay powered on.
         */
        static idleDisplaySleepDisabled: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to prevent idle sleep.
         */
        static idleSystemSleepDisabled: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to prevent sudden termination.
         */
        static suddenTerminationDisabled: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to prevent automatic termination.
         */
        static automaticTerminationDisabled: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to track the activity with an animation signpost interval.
         */
        static animationTrackingEnabled: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to track the activity with a signpost interval.
         */
        static trackingEnabled: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to indicate the app is performing a user-requested action.
         */
        static userInitiated: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to indicate the app is performing a user-requested action, but that the system can sleep on idle.
         */
        static userInitiatedAllowingIdleSystemSleep: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to indicate the app has initiated some kind of work, but not as the direct result of user request.
         */
        static background: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to indicate the activity requires the highest amount of timer and I/O precision available.
         */
        static latencyCritical: Foundation.ProcessInfo.ActivityOptions
        /**
         * A flag to indicate the app is responding to user interaction.
         */
        static userInteractive: Foundation.ProcessInfo.ActivityOptions
    }
}