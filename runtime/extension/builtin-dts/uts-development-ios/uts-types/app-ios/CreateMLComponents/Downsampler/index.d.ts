export * from "./DownStreamSequence"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class Downsampler<Input>{
    factor: Swift.Int
    /**
     * @paramLabel factor
     */
    constructor<Input>(factor: Swift.Int);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Input = S.Feature, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.Downsampler;
    /**
     * @paramLabel to
     */
    encode<Input>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Input>(from: Swift.Decoder);
}