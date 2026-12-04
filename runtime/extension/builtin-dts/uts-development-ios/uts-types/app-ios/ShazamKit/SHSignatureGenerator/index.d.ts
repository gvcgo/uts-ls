import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as ShazamKit from 'ShazamKit';
import * as AVFoundation from 'AVFoundation';

/**
 * An object for converting audio data into a signature.
 */
export class SHSignatureGenerator extends ObjectiveC.NSObject{
    /**
     * Creates a signature with the asset you specify.
     * @paramLabel from
     * @paramLabel completionHandler
     */
    static generateSignature(from: AVFoundation.AVAsset, completionHandler: (param0: [ShazamKit.SHSignature, Error])=> void): void;
    /**
     * Converts the audio buffer into a signature.
     * @paramLabel from
     */
    static signature(from: AVFoundation.AVAsset): ShazamKit.SHSignature;
    /**
     * Adds audio to the generator.
     * @paramLabel _
     * @paramLabel at
     */
    append(param1: AVFAudio.AVAudioPCMBuffer, at: AVFAudio.AVAudioTime): void;
    /**
     * Converts the audio buffer into a signature.
     */
    signature(): ShazamKit.SHSignature;
    constructor();
}