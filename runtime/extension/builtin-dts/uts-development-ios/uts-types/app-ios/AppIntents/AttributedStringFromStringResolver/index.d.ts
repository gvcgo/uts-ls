import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class AttributedStringFromStringResolver{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.String, context: AppIntents.IntentParameterContext<Foundation.AttributedString>): Foundation.AttributedString;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}