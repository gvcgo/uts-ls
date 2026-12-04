import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MorxChain{
    constructor();
    /**
     * @paramLabel defaultFlags
     * @paramLabel length
     * @paramLabel nFeatures
     * @paramLabel nSubtables
     * @paramLabel featureEntries
     */
    constructor(defaultFlags: Swift.UInt32, length: Swift.UInt32, nFeatures: Swift.UInt32, nSubtables: Swift.UInt32, featureEntries: (CoreText.MortFeatureEntry));
}