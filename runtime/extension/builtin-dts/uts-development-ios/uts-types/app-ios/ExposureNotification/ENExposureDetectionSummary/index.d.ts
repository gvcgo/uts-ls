import * as ObjectiveC from 'ObjectiveC';
import * as ExposureNotification from 'ExposureNotification';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A summary of exposures.
 */
export class ENExposureDetectionSummary extends ObjectiveC.NSObject{
    /**
     * An array of durations at specific radio signal attenuations.
     */
    attenuationDurations: Foundation.NSNumber[]
    /**
     * Number of days since the most recent exposure.
     */
    daysSinceLastExposure: Swift.Int
    /**
     * The number of keys that matched for an exposure detection.
     */
    matchedKeyCount: Swift.UInt64
    /**
     * The vaue that represents the highest risk score of all exposure incidents.
     */
    maximumRiskScore: Swift.UInt8
    /**
     * The value that represents the highest, full-range risk score of all the exposures for the user.
     */
    maximumRiskScoreFullRange: Swift.Double
    /**
     * The metadata associated with the summary.
     */
    metadata: 
    /**
     * The sum of the full-range risk scores for all exposures for the user. 
     */
    riskScoreSumFullRange: Swift.Double
    /**
     * The summary of each day that contains an exposure.
     */
    daySummaries: ExposureNotification.ENExposureDaySummary[]
    constructor();
}