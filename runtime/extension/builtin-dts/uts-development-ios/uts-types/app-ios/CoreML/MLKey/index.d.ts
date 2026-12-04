import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An abstract base class for machine learning key types.
 */
export class MLKey extends ObjectiveC.NSObject{
    /**
     * The name of the machine learning key.
     */
    name: Swift.String
    /**
     * The applicable scope of the machine learning key.
     */
    scope: Swift.String
}