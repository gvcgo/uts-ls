export * from "./AsyncIterator"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class PreprocessedFeatureSequence<Feature>{
    features: CreateMLComponents.TemporalFeature<Feature>[]
    count: Swift.Int
    /**
     * @paramLabel _
     */
    constructor<Feature = S.Feature, S>(param1: S);
    makeAsyncIterator<Feature>(): CreateMLComponents.PreprocessedFeatureSequence;
}