import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that defines a policy to automatically manage the storage of downloaded assets.
 */
export class AVAssetDownloadStorageManagementPolicy extends ObjectiveC.NSObject{
    /**
     * The eviction priority for an asset.
     */
    priority: AVFoundation.AVAssetDownloadedAssetEvictionPriority
    /**
     * The expiration date for an asset.
     */
    expirationDate: Foundation.Date
    constructor();
}