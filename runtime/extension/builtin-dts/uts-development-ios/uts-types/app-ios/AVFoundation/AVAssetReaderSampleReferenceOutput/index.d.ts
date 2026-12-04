import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that reads sample references from an asset track.
 */
export class AVAssetReaderSampleReferenceOutput extends AVFoundation.AVAssetReaderOutput{
    /**
     * Creates an object that supplies sample references.
     * @paramLabel track
     */
    constructor(track: AVFoundation.AVAssetTrack);
    /**
     * The track from which the output reads sample references.
     */
    track: AVFoundation.AVAssetTrack
}