import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export namespace StandardScaler{
    export class Transformer<Element>{
        mean: Element
        standardDeviation: Element
        /**
         * @paramLabel mean
         * @paramLabel standardDeviation
         */
        constructor<Element>(mean: Element, standardDeviation: Element);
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