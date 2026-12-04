import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';

/**
 * A group of related tracks in an asset.
 */
export class AVAssetTrackGroup extends ObjectiveC.NSObject{
    /**
     * The IDs of the tracks in the group.
     */
    trackIDs: Foundation.NSNumber[]
    constructor();
}