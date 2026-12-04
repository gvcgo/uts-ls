import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class BoostedTreeConfiguration{
    maximumDepth: Swift.Int
    maximumIterations: Swift.Int
    minimumLossReduction: Swift.Double
    minimumChildWeight: Swift.Double
    randomSeed: Swift.Int
    stepSize: Swift.Double
    earlyStoppingIterationCount: Swift.Int
    rowSubsample: Swift.Double
    columnSubsample: Swift.Double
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