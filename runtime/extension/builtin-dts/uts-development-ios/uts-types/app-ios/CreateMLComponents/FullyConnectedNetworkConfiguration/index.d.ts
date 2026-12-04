import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class FullyConnectedNetworkConfiguration{
    hiddenUnitCounts: Swift.Int[]
    maximumIterations: Swift.Int
    randomSeed: Swift.Int
    batchSize: Swift.Int
    constructor();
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