import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object used to decompress audio and play compressed or uncompressed audio.
 */
export class AVSampleBufferAudioRenderer extends ObjectiveC.NSObject{
    /**
     * The status of the audio renderer.
     */
    status: AVFoundation.AVQueuedSampleBufferRenderingStatus
    /**
     * The error that caused the renderer to no longer render sample buffers.
     */
    error: Error
    /**
     * The processing algorithm used to manage audio pitch at different rates.
     */
    audioTimePitchAlgorithm: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * The source audio channel layouts the audio renderer supports for spatialization.
     */
    allowedAudioSpatializationFormats: AVFoundation.AVAudioSpatializationFormats
    constructor();
    /**
     * The current audio volume for the audio renderer.
     */
    volume: Swift.Float
    /**
     * A Boolean value that indicates whether audio for the renderer is in a muted state.
     */
    isMuted: Swift.Bool
    /**
     * Flushes queued sample buffers with presentation time stamps later than or equal to the specified time.
     * @paramLabel fromSourceTime
     * @paramLabel completionHandler
     */
    flush(fromSourceTime: CoreMedia.CMTime, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Flushes queued sample buffers with presentation time stamps later than or equal to the specified time.
     * @paramLabel fromSourceTime
     */
    flush(fromSourceTime: CoreMedia.CMTime): Swift.Bool;
}