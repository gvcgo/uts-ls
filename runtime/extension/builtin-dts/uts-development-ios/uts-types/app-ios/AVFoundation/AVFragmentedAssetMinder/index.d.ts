import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that periodically checks whether the system adds new fragments to a fragmented asset.
 */
export class AVFragmentedAssetMinder extends ObjectiveC.NSObject{
    /**
     * Creates a fragmented asset minder that monitors the specified asset at the indicated minding interval.
     * @paramLabel asset
     * @paramLabel mindingInterval
     */
    constructor(asset: AVFoundation.AVAsset, mindingInterval: Swift.Double);
    /**
     * An interval that specifies when to perform a check for additional fragments.
     */
    mindingInterval: Swift.Double
    /**
     * The minded array of fragmented assets.
     */
    assets: AVFoundation.AVAsset[]
    /**
     * Adds a fragmented asset to the array of minded assets.
     * @paramLabel _
     */
    addFragmentedAsset(param1: AVFoundation.AVAsset): void;
    /**
     * Removes a fragmented asset from the array of minded assets.
     * @paramLabel _
     */
    removeFragmentedAsset(param1: AVFoundation.AVAsset): void;
    /**
     * Creates a fragmented asset minder that monitors the specified asset at the indicated minding interval.
     */
    constructor();
}