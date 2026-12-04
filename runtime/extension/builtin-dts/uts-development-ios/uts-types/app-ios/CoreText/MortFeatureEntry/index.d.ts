import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MortFeatureEntry{
    constructor();
    /**
     * @paramLabel featureType
     * @paramLabel featureSelector
     * @paramLabel enableFlags
     * @paramLabel disableFlags
     */
    constructor(featureType: Swift.UInt16, featureSelector: Swift.UInt16, enableFlags: Swift.UInt32, disableFlags: Swift.UInt32);
}