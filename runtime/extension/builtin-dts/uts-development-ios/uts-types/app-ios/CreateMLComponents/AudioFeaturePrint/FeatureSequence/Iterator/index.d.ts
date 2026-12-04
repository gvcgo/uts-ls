import * as CreateMLComponents from 'CreateMLComponents';

export namespace AudioFeaturePrint{
    export namespace FeatureSequence{
        export class Iterator{
            next(): CreateMLComponents.TemporalFeature<CoreML.MLShapedArray>;
        }
    }
}