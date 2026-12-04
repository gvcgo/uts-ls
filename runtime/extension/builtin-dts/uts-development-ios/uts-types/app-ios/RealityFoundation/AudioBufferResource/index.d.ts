import * as RealityKit from 'RealityKit';
import * as AVFAudio from 'AVFAudio';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class AudioBufferResource extends RealityKit.AudioResource{
    shouldLoop: Swift.Bool
    /**
     * @paramLabel buffer
     * @paramLabel inputMode
     * @paramLabel shouldLoop
     */
    constructor(buffer: AVFAudio.AVAudioBuffer, inputMode: RealityKit.AudioResource.InputMode, shouldLoop: Swift.Bool);
}