import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A URL session that creates and executes asset download tasks.
 */
export class AVAssetDownloadURLSession extends Foundation.URLSession{
    /**
     * Creates a URL session to download assets.
     * @paramLabel configuration
     * @paramLabel assetDownloadDelegate
     * @paramLabel delegateQueue
     */
    constructor(configuration: Foundation.URLSessionConfiguration, assetDownloadDelegate: AVFoundation.AVAssetDownloadDelegate, delegateQueue: Foundation.OperationQueue);
    /**
     * Creates a download task to download the asset to the indicated location.
     * @paramLabel asset
     * @paramLabel destinationURL
     * @paramLabel options
     */
    makeAssetDownloadTask(asset: AVFoundation.AVURLAsset, destinationURL: Foundation.URL, options: ): AVFoundation.AVAssetDownloadTask;
    /**
     * Creates a download task to download the asset to the indicated location.
     * @paramLabel asset
     * @paramLabel assetTitle
     * @paramLabel assetArtworkData
     * @paramLabel options
     */
    makeAssetDownloadTask(asset: AVFoundation.AVURLAsset, assetTitle: Swift.String, assetArtworkData: Foundation.Data, options: ): AVFoundation.AVAssetDownloadTask;
    /**
     * Creates a download task to download the asset and media selections.
     * @paramLabel with
     * @paramLabel mediaSelections
     * @paramLabel assetTitle
     * @paramLabel assetArtworkData
     * @paramLabel options
     */
    aggregateAssetDownloadTask(_with: AVFoundation.AVURLAsset, mediaSelections: AVFoundation.AVMediaSelection[], assetTitle: Swift.String, assetArtworkData: Foundation.Data, options: ): AVFoundation.AVAggregateAssetDownloadTask;
    /**
     * Creates a download task to download the asset to the indicated location.
     * @paramLabel downloadConfiguration
     */
    makeAssetDownloadTask(downloadConfiguration: AVFoundation.AVAssetDownloadConfiguration): AVFoundation.AVAssetDownloadTask;
}