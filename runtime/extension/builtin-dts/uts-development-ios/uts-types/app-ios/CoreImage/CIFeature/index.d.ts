import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * The abstract superclass for objects representing notable features detected in an image.
 */
export class CIFeature extends ObjectiveC.NSObject{
    /**
     * The type of feature that was discovered.
     */
    type: Swift.String
    /**
     * The rectangle that holds discovered feature.
     */
    bounds: CoreFoundation.CGRect
    constructor();
}