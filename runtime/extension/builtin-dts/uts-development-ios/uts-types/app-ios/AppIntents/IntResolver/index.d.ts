import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class IntResolver{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.Int, context: AppIntents.IntentParameterContext<Swift.Int>): Swift.Int;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}