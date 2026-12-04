import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A mutable object that you use to create a new storage management policy.
 */
export class AVMutableAssetDownloadStorageManagementPolicy extends AVFoundation.AVAssetDownloadStorageManagementPolicy{
    /**
     * The eviction priority for a downloaded asset.
     */
    priority: AVFoundation.AVAssetDownloadedAssetEvictionPriority
    /**
     * The expiration date for an asset.
     */
    expirationDate: Foundation.Date
    constructor();
}