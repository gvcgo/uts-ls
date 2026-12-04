import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class BoolFromStringResolver{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve(from: Swift.String, context: AppIntents.IntentParameterContext<Swift.Bool>): Swift.Bool;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}