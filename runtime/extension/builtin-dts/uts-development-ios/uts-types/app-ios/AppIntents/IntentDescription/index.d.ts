import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';
import * as Foundation from 'Foundation';

export class IntentDescription{
    descriptionText: Foundation.LocalizedStringResource
    categoryName: Foundation.LocalizedStringResource
    searchKeywords: Foundation.LocalizedStringResource[]
    /**
     * @paramLabel _
     * @paramLabel categoryName
     * @paramLabel searchKeywords
     */
    constructor(param1: Foundation.LocalizedStringResource, categoryName: Foundation.LocalizedStringResource, searchKeywords: Foundation.LocalizedStringResource[]);
    /**
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
}