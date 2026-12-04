import * as ObjectiveC from 'ObjectiveC';
import * as ExposureNotification from 'ExposureNotification';
import * as Swift from 'Swift';

/**
 * The summary of exposures for a specific time period or report type.
 */
export class ENExposureSummaryItem extends ObjectiveC.NSObject{
    /**
     * The highest score of all exposures for this item.
     */
    maximumScore: Swift.Double
    /**
     * The sum of scores for all exposure for this item.
     */
    scoreSum: Swift.Double
    /**
     * The sum of exposure durations weighted by their attenuation.
     */
    weightedDurationSum: Swift.Double
    constructor();
}