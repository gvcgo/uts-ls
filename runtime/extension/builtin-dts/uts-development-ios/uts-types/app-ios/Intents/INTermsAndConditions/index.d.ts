import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INTermsAndConditions extends ObjectiveC.NSObject{
    /**
     * @paramLabel localizedTermsAndConditionsText
     * @paramLabel privacyPolicyURL
     * @paramLabel termsAndConditionsURL
     */
    constructor(localizedTermsAndConditionsText: Swift.String, privacyPolicyURL: Foundation.URL, termsAndConditionsURL: Foundation.URL);
    localizedTermsAndConditionsText: Swift.String
    privacyPolicyURL: Foundation.URL
    termsAndConditionsURL: Foundation.URL
    constructor();
}