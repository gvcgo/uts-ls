import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class StringFromDoubleResolver{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.Double, context: AppIntents.IntentParameterContext<Swift.String>): Swift.String;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}