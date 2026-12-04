import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class IntentDialog{
    /**
     * @paramLabel _
     */
    constructor(param1: Foundation.LocalizedStringResource);
    /**
     * @paramLabel full
     * @paramLabel supporting
     */
    constructor(full: Foundation.LocalizedStringResource, supporting: Foundation.LocalizedStringResource);
    /**
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * @paramLabel stringInterpolation
     */
    constructor(stringInterpolation: Swift.String.LocalizationValue.StringInterpolation);
}