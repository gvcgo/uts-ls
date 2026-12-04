import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntFeatureName{
    constructor();
    /**
     * @paramLabel featureType
     * @paramLabel settingCount
     * @paramLabel offsetToSettings
     * @paramLabel featureFlags
     * @paramLabel nameID
     */
    constructor(featureType: Swift.UInt16, settingCount: Swift.UInt16, offsetToSettings: Swift.Int32, featureFlags: Swift.UInt16, nameID: Swift.Int16);
}