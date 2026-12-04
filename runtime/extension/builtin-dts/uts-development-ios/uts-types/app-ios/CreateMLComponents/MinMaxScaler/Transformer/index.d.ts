import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace MinMaxScaler{
    export class Transformer<Element>{
        desiredRange: Swift.ClosedRange<Element>
        fittedRange: Swift.ClosedRange<Element>
        /**
         * @paramLabel desiredRange
         * @paramLabel fittedRange
         */
        constructor<Element>(desiredRange: Swift.ClosedRange<Element>, fittedRange: Swift.ClosedRange<Element>);
        /**
         * @paramLabel to
         * @paramLabel eventHandler
         */
        applied<Element>(to: Element, eventHandler: (param0: (CreateMLComponents.Event))=> void): Element;
        /**
         * @paramLabel into
         */
        hash<Element>(into: Swift.Hasher): void;
        hashValue: Swift.Int
        debugDescription: Swift.String
        /**
         * @paramLabel to
         */
        encode<Element>(to: Swift.Encoder): void;
        /**
         * @paramLabel from
         */
        constructor<Element>(from: Swift.Decoder);
    }
}