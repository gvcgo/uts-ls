import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class StringFromIntResolver<Input, Output>{
    /**
     * @paramLabel from
     * @paramLabel context
     */
    resolve<Input, Output>(from: Input, context: AppIntents.IntentParameterContext<Output>): Output;
    /**
     * @paramLabel into
     */
    hash<Input, Output>(into: Swift.Hasher): void;
    hashValue: Swift.Int
}