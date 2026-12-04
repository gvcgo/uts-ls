import * as CreateMLComponents from 'CreateMLComponents';

export namespace PreprocessedFeatureSequence{
    export class AsyncIterator<Feature>{
        next<Feature>(): CreateMLComponents.TemporalFeature<Feature>;
    }
}