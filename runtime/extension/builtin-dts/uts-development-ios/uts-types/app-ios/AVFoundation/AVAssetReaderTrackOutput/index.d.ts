import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that reads media data from a single track of an asset.
 */
export class AVAssetReaderTrackOutput extends AVFoundation.AVAssetReaderOutput{
    /**
     * Creates an object that reads media data from an asset track.
     * @paramLabel track
     * @paramLabel outputSettings
     */
    constructor(track: AVFoundation.AVAssetTrack, outputSettings: );
    /**
     * The track from which the output reads sample buffers.
     */
    track: AVFoundation.AVAssetTrack
    /**
     * The output settings for this track output.
     */
    outputSettings: 
    /**
     * The processing algorithm to use for scaled audio edits.
     */
    audioTimePitchAlgorithm: AVFoundation.AVAudioTimePitchAlgorithm
}