import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as MediaToolbox from 'MediaToolbox';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object that represents the parameters that you apply when adding an audio track to a mix.
 */
export class AVAudioMixInputParameters extends ObjectiveC.NSObject{
    /**
     * The identifier of the audio track to which the parameters should be applied.
     */
    trackID: Swift.Int32
    /**
     * The processing algorithm used to manage audio pitch for scaled audio edits.
     */
    audioTimePitchAlgorithm: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * The audio processing tap associated with the track.
     */
    audioTapProcessor: MediaToolbox.MTAudioProcessingTap
    /**
     * Retrieves the volume ramp that includes the specified time.
     * @paramLabel for
     * @paramLabel startVolume
     * @paramLabel endVolume
     * @paramLabel timeRange
     */
    getVolumeRamp(_for: CoreMedia.CMTime, startVolume: Swift.UnsafeMutablePointer<Swift.Float>, endVolume: Swift.UnsafeMutablePointer<Swift.Float>, timeRange: Swift.UnsafeMutablePointer<CoreMedia.CMTimeRange>): Swift.Bool;
    constructor();
}