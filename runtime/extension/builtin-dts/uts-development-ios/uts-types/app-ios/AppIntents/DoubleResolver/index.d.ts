import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class DoubleResolver{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.Double, context: AppIntents.IntentParameterContext<Swift.Double>): Swift.Double;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}