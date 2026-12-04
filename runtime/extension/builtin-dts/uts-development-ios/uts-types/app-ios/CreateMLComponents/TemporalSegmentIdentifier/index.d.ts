import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class TemporalSegmentIdentifier{
    source: Swift.String
    range: Swift.Range<Swift.Int>
    timescale: Swift.Int
    rangeInSeconds: Swift.Range<Swift.Double>
    durationInSeconds: Swift.Double
    /**
     * @paramLabel source
     * @paramLabel range
     * @paramLabel timescale
     */
    constructor(source: Swift.String, range: Swift.Range<Swift.Int>, timescale: Swift.Int);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}