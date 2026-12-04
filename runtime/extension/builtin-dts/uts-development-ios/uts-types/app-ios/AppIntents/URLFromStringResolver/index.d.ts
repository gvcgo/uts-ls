import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class URLFromStringResolver{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.String, context: AppIntents.IntentParameterContext<Foundation.URL>): Foundation.URL;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}