import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export namespace NormalizationScaler{
    export class Transformer<Element>{
        scale: Element
        /**
         * @paramLabel scale
         */
        constructor<Element>(scale: Element);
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