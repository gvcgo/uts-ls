import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that describes the independent decodability of audio samples.
 */
export class AVSampleCursorAudioDependencyInfo{
    /**
     * Creates an audio sample decodability information structure with the specified values.
     */
    constructor();
    /**
     * Creates an audio sample decodability information structure with the specified values.
     * @paramLabel audioSampleIsIndependentlyDecodable
     * @paramLabel audioSamplePacketRefreshCount
     */
    constructor(audioSampleIsIndependentlyDecodable: ObjectiveC.ObjCBool, audioSamplePacketRefreshCount: Swift.Int);
}