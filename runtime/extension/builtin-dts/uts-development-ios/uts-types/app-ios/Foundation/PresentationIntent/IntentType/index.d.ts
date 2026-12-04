import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PresentationIntent{
    export class IntentType{
        kind: Foundation.PresentationIntent.Kind
        identity: Swift.Int
        debugDescription: Swift.String
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}