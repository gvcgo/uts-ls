import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as MediaToolbox from 'MediaToolbox';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * The parameters you use when adding an audio track to a mix.
 */
export class AVMutableAudioMixInputParameters extends AVFoundation.AVAudioMixInputParameters{
    /**
     * Creates a mutable input parameters object for a given track.
     * @paramLabel track
     */
    constructor(track: AVFoundation.AVAssetTrack);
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
     * Sets a volume ramp to apply during a specified time range.
     * @paramLabel fromStartVolume
     * @paramLabel toEndVolume
     * @paramLabel timeRange
     */
    setVolumeRamp(fromStartVolume: Swift.Float, toEndVolume: Swift.Float, timeRange: CoreMedia.CMTimeRange): void;
    /**
     * Sets the value of the audio volume starting at the specified time. 
     * @paramLabel _
     * @paramLabel at
     */
    setVolume(param1: Swift.Float, at: CoreMedia.CMTime): void;
    /**
     * Creates a mutable input parameters object for a given track.
     */
    constructor();
}