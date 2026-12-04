import * as CreateMLComponents from 'CreateMLComponents';

export namespace VideoReader{
    export namespace AsyncFrames{
        export class Iterator{
            next(): CreateMLComponents.TemporalFeature<CoreImage.CIImage>;
        }
    }
}