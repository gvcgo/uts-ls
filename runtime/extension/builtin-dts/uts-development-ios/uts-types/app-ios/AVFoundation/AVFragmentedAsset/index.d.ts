import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An asset with a duration that the system can extend without modifying its existing media data.
 */
export class AVFragmentedAsset extends AVFoundation.AVURLAsset{
    /**
     * The tracks an asset contains.
     */
    tracks: AVFoundation.AVFragmentedAssetTrack[]
    /**
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Returns a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVFragmentedAssetTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVFragmentedAssetTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVFragmentedAssetTrack;
    /**
     * Returns tracks that present media of a specified characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVFragmentedAssetTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVFragmentedAssetTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVFragmentedAssetTrack[];
    /**
     * Returns tracks that present media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVFragmentedAssetTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVFragmentedAssetTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVFragmentedAssetTrack[];
}