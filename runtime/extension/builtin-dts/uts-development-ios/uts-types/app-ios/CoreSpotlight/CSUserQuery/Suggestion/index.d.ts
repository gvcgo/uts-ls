import * as CoreSpotlight from 'CoreSpotlight';
import * as Swift from 'Swift';

export namespace CSUserQuery{
    export class Suggestion{
        /**
         * The stable identity of the entity associated with this instance.
         */
        id: Swift.String
        suggestion: CoreSpotlight.CSSuggestion
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}