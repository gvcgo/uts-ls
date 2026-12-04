import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class TemporalFeature<Feature>{
    id: CreateMLComponents.TemporalSegmentIdentifier
    feature: Feature
    /**
     * @paramLabel id
     * @paramLabel feature
     */
    constructor<Feature>(id: CreateMLComponents.TemporalSegmentIdentifier, feature: Feature);
    /**
     * @paramLabel into
     */
    hash<Feature>(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel to
     */
    encode<Feature>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Feature>(from: Swift.Decoder);
}