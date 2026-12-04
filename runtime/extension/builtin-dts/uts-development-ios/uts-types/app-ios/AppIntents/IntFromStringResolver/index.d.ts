import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class IntFromStringResolver{
    radix: Swift.Int
    /**
     * @paramLabel radix
     */
    constructor(radix: Swift.Int);
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.String, context: AppIntents.IntentParameterContext<Swift.Int>): Swift.Int;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}