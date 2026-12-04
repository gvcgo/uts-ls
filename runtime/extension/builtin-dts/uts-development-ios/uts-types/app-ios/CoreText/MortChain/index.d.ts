import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MortChain{
    constructor();
    /**
     * @paramLabel defaultFlags
     * @paramLabel length
     * @paramLabel nFeatures
     * @paramLabel nSubtables
     * @paramLabel featureEntries
     */
    constructor(defaultFlags: Swift.UInt32, length: Swift.UInt32, nFeatures: Swift.UInt16, nSubtables: Swift.UInt16, featureEntries: (CoreText.MortFeatureEntry));
}