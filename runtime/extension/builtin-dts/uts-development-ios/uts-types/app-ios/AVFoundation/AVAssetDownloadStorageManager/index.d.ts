import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that manages policies to automatically purge downloaded assets.
 */
export class AVAssetDownloadStorageManager extends ObjectiveC.NSObject{
    /**
     * Returns the shared storage manager instance.
     */
    static shared(): AVFoundation.AVAssetDownloadStorageManager;
    /**
     * Sets a storage policy for the downloaded asset.
     * @paramLabel _
     * @paramLabel for
     */
    setStorageManagementPolicy(param1: AVFoundation.AVAssetDownloadStorageManagementPolicy, _for: Foundation.URL): void;
    /**
     * Returns the storage management policy for a downloaded asset.
     * @paramLabel for
     */
    storageManagementPolicy(_for: Foundation.URL): AVFoundation.AVAssetDownloadStorageManagementPolicy;
    constructor();
}