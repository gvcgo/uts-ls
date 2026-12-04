import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class ImputeTransformer<Element>{
    value: Element
    /**
     * @paramLabel value
     */
    constructor<Element>(value: Element);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Element>(to: Element, eventHandler: (param0: (CreateMLComponents.Event))=> void): Element;
    /**
     * @paramLabel to
     */
    encode<Element>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Element>(from: Swift.Decoder);
    debugDescription: Swift.String
    /**
     * @paramLabel into
     */
    hash<Element>(into: Swift.Hasher): void;
    hashValue: Swift.Int
}