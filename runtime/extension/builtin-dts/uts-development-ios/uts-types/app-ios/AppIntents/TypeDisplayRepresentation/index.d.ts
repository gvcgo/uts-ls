import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';
import * as Foundation from 'Foundation';

export class TypeDisplayRepresentation{
    name: Foundation.LocalizedStringResource
    numericFormat: Foundation.LocalizedStringResource
    /**
     * @paramLabel name
     * @paramLabel numericFormat
     */
    constructor(name: Foundation.LocalizedStringResource, numericFormat: Foundation.LocalizedStringResource);
    /**
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
}