import * as CreateMLComponents from 'CreateMLComponents';

export namespace VideoReader{
    export namespace CameraAsyncBuffers{
        export class Iterator{
            next(): CreateMLComponents.TemporalFeature<CoreImage.CIImage>;
        }
    }
}