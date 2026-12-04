import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as AVFAudio from 'AVFAudio';

export class AudioConvertingTransformer{
    targetFormat: AVFAudio.AVAudioFormat
    /**
     * @paramLabel targetFormat
     */
    constructor(targetFormat: AVFAudio.AVAudioFormat);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: AVFAudio.AVAudioPCMBuffer, eventHandler: (param0: (CreateMLComponents.Event))=> void): AVFAudio.AVAudioPCMBuffer;
    debugDescription: Swift.String
}