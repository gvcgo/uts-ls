import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A result object that contains data about the presence and strength of tremors during a one-minute interval.
 */
export class CMTremorResult extends ObjectiveC.NSObject{
    /**
     * The result’s start time and date.
     */
    startDate: Foundation.Date
    /**
     * The result's end time and date.
     */
    endDate: Foundation.Date
    /**
     * The percentage of time when the algorithm couldn’t make a determination.
     */
    percentUnknown: Swift.Float
    /**
     * The percentage of time when no tremor was detected.
     */
    percentNone: Swift.Float
    /**
     * The percentage of time when a tremor was likely, and the displacement amplitude was slight.
     */
    percentSlight: Swift.Float
    /**
     * The percentage of time when a tremor was likely, and the displacement amplitude was mild.
     */
    percentMild: Swift.Float
    /**
     * The percentage of time when a tremor was likely, and the displacement amplitude was moderate.
     */
    percentModerate: Swift.Float
    /**
     * The percentage of time when a tremor was likely, and the displacement amplitude was strong.
     */
    percentStrong: Swift.Float
    constructor();
}