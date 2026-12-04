export * from "./WindowSequence"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class SlidingWindowTransformer<Input>{
    stride: Swift.Int
    length: Swift.Int
    /**
     * @paramLabel stride
     * @paramLabel length
     */
    constructor<Input>(stride: Swift.Int, length: Swift.Int);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Input = S.Feature, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.SlidingWindowTransformer;
    /**
     * @paramLabel to
     */
    encode<Input>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Input>(from: Swift.Decoder);
}