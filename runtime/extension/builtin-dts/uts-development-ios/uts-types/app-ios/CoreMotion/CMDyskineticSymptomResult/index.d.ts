import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A result object that contains data about the likely presence of dyskinetic symptoms during a one-minute interval.
 */
export class CMDyskineticSymptomResult extends ObjectiveC.NSObject{
    /**
     * The result’s start time and date.
     */
    startDate: Foundation.Date
    /**
     * The result's end time and date.
     */
    endDate: Foundation.Date
    /**
     * The percentage of time when dyskinetic symptoms were unlikely.
     */
    percentUnlikely: Swift.Float
    /**
     * The percentage of time when dyskinetic symptoms were likely.
     */
    percentLikely: Swift.Float
    constructor();
}