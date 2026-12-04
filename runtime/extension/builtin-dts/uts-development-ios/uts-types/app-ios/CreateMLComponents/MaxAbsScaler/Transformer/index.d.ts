import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export namespace MaxAbsScaler{
    export class Transformer<Element>{
        maximumAbsoluteValue: Element
        /**
         * @paramLabel maximumAbsoluteValue
         */
        constructor<Element>(maximumAbsoluteValue: Element);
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