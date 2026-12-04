import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class Classification<Label>{
    label: Label
    probability: Swift.Float
    /**
     * @paramLabel label
     * @paramLabel probability
     */
    constructor<Label>(label: Label, probability: Swift.Float);
    /**
     * @paramLabel into
     */
    hash<Label>(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel to
     */
    encode<Label>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Label>(from: Swift.Decoder);
}