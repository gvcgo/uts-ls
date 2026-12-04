import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

export namespace VNVideoProcessor{
    /**
     * An object that defines a time-based cadence for processing a video stream.
     */
    export class TimeIntervalCadence extends Vision.VNVideoProcessor.Cadence{
        /**
         * Creates a new time-based cadence with a time interval.
         * @paramLabel _
         */
        constructor(param1: Swift.Double);
        /**
         * The time interval of the cadence.
         */
        timeInterval: Swift.Double
    }
}