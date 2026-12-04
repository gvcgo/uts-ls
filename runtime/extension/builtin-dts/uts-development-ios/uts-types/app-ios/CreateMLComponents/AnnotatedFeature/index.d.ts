import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class AnnotatedFeature<Feature, Annotation>{
    feature: Feature
    annotation: Annotation
    /**
     * @paramLabel feature
     * @paramLabel annotation
     */
    constructor<Feature, Annotation>(feature: Feature, annotation: Annotation);
    /**
     * @paramLabel to
     */
    encode<Feature, Annotation>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Feature, Annotation>(from: Swift.Decoder);
    /**
     * @paramLabel into
     */
    hash<Feature, Annotation>(into: Swift.Hasher): void;
    hashValue: Swift.Int
}