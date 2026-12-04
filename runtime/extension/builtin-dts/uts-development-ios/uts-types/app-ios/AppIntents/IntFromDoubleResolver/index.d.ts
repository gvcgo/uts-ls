import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class IntFromDoubleResolver{
    roundingRule: Swift.FloatingPointRoundingRule
    /**
     * @paramLabel roundingRule
     */
    constructor(roundingRule: Swift.FloatingPointRoundingRule);
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.Double, context: AppIntents.IntentParameterContext<Swift.Int>): Swift.Int;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}