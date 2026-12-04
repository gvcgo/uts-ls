import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that provides the configuration for a download task.
 */
export class AVAssetDownloadConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a download configuration for a media asset.
     * @paramLabel asset
     * @paramLabel title
     */
    constructor(asset: AVFoundation.AVURLAsset, title: Swift.String);
    /**
     * A data value that represents the asset’s artwork.
     */
    artworkData: Foundation.Data
    /**
     * The configuration for the primary content that the task downloads.
     */
    primaryContentConfiguration: AVFoundation.AVAssetDownloadContentConfiguration
    /**
     * The configuration for the auxiliary content that the task downloads.
     */
    auxiliaryContentConfigurations: AVFoundation.AVAssetDownloadContentConfiguration[]
    /**
     * A Boolean value that indicates whether the task optimizes auxiliary content selection.
     */
    optimizesAuxiliaryContentConfigurations: Swift.Bool
}