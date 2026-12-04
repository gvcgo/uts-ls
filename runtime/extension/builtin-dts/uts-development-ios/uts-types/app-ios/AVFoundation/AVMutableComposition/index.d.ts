import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that you use to create a new composition from existing assets.
 */
export class AVMutableComposition extends AVFoundation.AVComposition{
    /**
     * The tracks that a composition contains.
     */
    tracks: AVFoundation.AVMutableCompositionTrack[]
    /**
     * The encoded or authored size of the visual portion of the asset.
     */
    naturalSize: CoreFoundation.CGSize
    /**
     * Creates a mutable composition that uses the specified initialization options.
     * @paramLabel urlAssetInitializationOptions
     */
    constructor(urlAssetInitializationOptions: );
    /**
     * Creates a mutable composition that uses the specified initialization options.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates a mutable composition that uses the specified initialization options.
     */
    constructor();
    /**
     * Inserts all the tracks within a given time range of a specified asset into the composition.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     */
    insertTimeRange(param1: CoreMedia.CMTimeRange, of: AVFoundation.AVAsset, at: CoreMedia.CMTime): void;
    /**
     * Inserts all the tracks within a given time range of a specified asset into the composition.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     * @paramLabel completionHandler
     */
    insertTimeRange(param1: CoreMedia.CMTimeRange, of: AVFoundation.AVAsset, at: CoreMedia.CMTime, completionHandler: (param0: (Error))=> void): void;
    /**
     * Inserts all the tracks within a given time range of a specified asset into the composition.
     * @paramLabel _
     * @paramLabel of
     * @paramLabel at
     */
    insertTimeRange(param1: CoreMedia.CMTimeRange, of: AVFoundation.AVAsset, at: CoreMedia.CMTime): void;
    /**
     * Adds or extends an empty time range within all tracks of the composition.
     * @paramLabel _
     */
    insertEmptyTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Removes a specified time range from all tracks of the composition.
     * @paramLabel _
     */
    removeTimeRange(param1: CoreMedia.CMTimeRange): void;
    /**
     * Changes the duration of all tracks in a given time range.
     * @paramLabel _
     * @paramLabel toDuration
     */
    scaleTimeRange(param1: CoreMedia.CMTimeRange, toDuration: CoreMedia.CMTime): void;
    /**
     * Adds an empty track to a composition.
     * @paramLabel withMediaType
     * @paramLabel preferredTrackID
     */
    addMutableTrack(withMediaType: AVFoundation.AVMediaType, preferredTrackID: Swift.Int32): AVFoundation.AVMutableCompositionTrack;
    /**
     * Removes a specified track from the composition.
     * @paramLabel _
     */
    removeTrack(param1: AVFoundation.AVCompositionTrack): void;
    /**
     * Returns a composition track into which you can insert any time range of the specified asset track.
     * @paramLabel compatibleWith
     */
    mutableTrack(compatibleWith: AVFoundation.AVAssetTrack): AVFoundation.AVMutableCompositionTrack;
    /**
     * Returns a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVMutableCompositionTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVMutableCompositionTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVMutableCompositionTrack;
    /**
     * Returns tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVMutableCompositionTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVMutableCompositionTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVMutableCompositionTrack[];
    /**
     * Returns tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMutableCompositionTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVMutableCompositionTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMutableCompositionTrack[];
}