import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * A type that pairs a sound classifier’s prediction with its confidence in that prediction.
 */
export class SNClassification extends ObjectiveC.NSObject{
    /**
     * A prediction label that’s one of the classifications a sound classifier’s underlying model defines.
     */
    identifier: Swift.String
    /**
     * The confidence value the model has in its prediction.
     */
    confidence: Swift.Double
}