import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as SoundAnalysis from 'SoundAnalysis';

/**
 * A result that contains the highest-ranking classifications in a time range.
 */
export class SNClassificationResult extends ObjectiveC.NSObject{
    /**
     * A sorted array of the request’s top classification candidates.
     */
    classifications: SoundAnalysis.SNClassification[]
    /**
     * The time span that corresponds to the result’s classifications.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * Returns the classification for an identifier.
     * @paramLabel forIdentifier
     */
    classification(forIdentifier: Swift.String): SoundAnalysis.SNClassification;
}