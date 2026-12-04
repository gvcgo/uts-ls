import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object that you use to inspect locally cached media data.
 */
export class AVAssetCache extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the asset is playable without an internet connection.
     */
    isPlayableOffline: Swift.Bool
    /**
     * Returns an array of locally cached media selection options that are available for offline use.
     * @paramLabel in
     */
    mediaSelectionOptions(_in: AVFoundation.AVMediaSelectionGroup): AVFoundation.AVMediaSelectionOption[];
}