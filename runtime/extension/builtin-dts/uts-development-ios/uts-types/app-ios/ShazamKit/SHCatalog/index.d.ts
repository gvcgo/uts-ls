import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An abstract base class for storing reference signatures and their associated metadata.
 */
export class SHCatalog extends ObjectiveC.NSObject{
    /**
     * The minimum duration of a query signature that you use to match reference signatures in the catalog.
     */
    minimumQuerySignatureDuration: Swift.Double
    /**
     * The maximum duration of a query signature that you use to match reference signatures in the catalog.
     */
    maximumQuerySignatureDuration: Swift.Double
}