import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A task that downloads multiple media selections for an asset.
 */
export class AVAggregateAssetDownloadTask extends Foundation.URLSessionTask{
    /**
     * The asset the parent task downloads.
     */
    urlAsset: AVFoundation.AVURLAsset
}