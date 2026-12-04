import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntFeatureHeader{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel featureNameCount
     * @paramLabel featureSetCount
     * @paramLabel reserved
     * @paramLabel names
     * @paramLabel settings
     * @paramLabel runs
     */
    constructor(version: Swift.Int32, featureNameCount: Swift.UInt16, featureSetCount: Swift.UInt16, reserved: Swift.Int32, names: (CoreText.sfntFeatureName), settings: (CoreText.sfntFontFeatureSetting), runs: (CoreText.sfntFontRunFeature));
}