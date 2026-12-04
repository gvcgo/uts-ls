import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class StringEncodingDetectionOptionsKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static suggestedEncodingsKey: Foundation.StringEncodingDetectionOptionsKey
    static disallowedEncodingsKey: Foundation.StringEncodingDetectionOptionsKey
    static useOnlySuggestedEncodingsKey: Foundation.StringEncodingDetectionOptionsKey
    static allowLossyKey: Foundation.StringEncodingDetectionOptionsKey
    static fromWindowsKey: Foundation.StringEncodingDetectionOptionsKey
    static lossySubstitutionKey: Foundation.StringEncodingDetectionOptionsKey
    static likelyLanguageKey: Foundation.StringEncodingDetectionOptionsKey
}