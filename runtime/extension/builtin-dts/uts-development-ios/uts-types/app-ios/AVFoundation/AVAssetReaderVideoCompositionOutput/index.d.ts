import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that reads composited video frames from one or more tracks of an asset.
 */
export class AVAssetReaderVideoCompositionOutput extends AVFoundation.AVAssetReaderOutput{
    /**
     * Creates an object that reads composited video frames from the specified video tracks.
     * @paramLabel videoTracks
     * @paramLabel videoSettings
     */
    constructor(videoTracks: AVFoundation.AVAssetTrack[], videoSettings: );
    /**
     * The tracks from which the output reads the composited video.
     */
    videoTracks: AVFoundation.AVAssetTrack[]
    /**
     * The video settings that the output uses.
     */
    videoSettings: 
    /**
     * The video composition to use for the output.
     */
    videoComposition: AVFoundation.AVVideoComposition
    /**
     * A custom video compositor for the output.
     */
    customVideoCompositor: AVFoundation.AVVideoCompositing
}