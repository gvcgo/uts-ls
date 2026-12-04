import * as CreateMLComponents from 'CreateMLComponents';

export namespace AudioReader{
    export namespace AsyncBuffers{
        export class Iterator{
            next(): CreateMLComponents.TemporalFeature<AVFAudio.AVAudioPCMBuffer>;
        }
    }
}