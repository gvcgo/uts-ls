import * as CreateMLComponents from 'CreateMLComponents';

export namespace AudioReader{
    export namespace MicrophoneAsyncBuffers{
        export class Iterator{
            next(): CreateMLComponents.TemporalFeature<AVFAudio.AVAudioPCMBuffer>;
        }
    }
}