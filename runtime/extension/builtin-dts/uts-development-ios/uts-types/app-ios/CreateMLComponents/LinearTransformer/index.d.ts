import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class LinearTransformer<Element>{
    scale: Element
    offset: Element
    /**
     * @paramLabel scale
     * @paramLabel offset
     */
    constructor<Element>(scale: Element, offset: Element);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Element>(to: Element, eventHandler: (param0: (CreateMLComponents.Event))=> void): Element;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Element = S.Element, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Element[];
    /**
     * @paramLabel into
     */
    hash<Element>(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode<Element>(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor<Element>(from: Swift.Decoder);
    debugDescription: Swift.String
}