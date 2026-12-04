import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that reads audio samples that result from mixing audio from one or more tracks.
 */
export class AVAssetReaderAudioMixOutput extends AVFoundation.AVAssetReaderOutput{
    /**
     * Creates an object that reads mixed audio from the specified audio tracks.
     * @paramLabel audioTracks
     * @paramLabel audioSettings
     */
    constructor(audioTracks: AVFoundation.AVAssetTrack[], audioSettings: );
    /**
     * The tracks from which the output reads audio.
     */
    audioTracks: AVFoundation.AVAssetTrack[]
    /**
     * The audio settings that the output uses.
     */
    audioSettings: 
    /**
     * The audio mix to use with this output.
     */
    audioMix: AVFoundation.AVAudioMix
    /**
     * The processing algorithm to use for scaled audio edits.
     */
    audioTimePitchAlgorithm: AVFoundation.AVAudioTimePitchAlgorithm
}