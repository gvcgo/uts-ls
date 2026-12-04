import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A session used to download HTTP Live Streaming assets.
 */
export class AVAssetDownloadTask extends Foundation.URLSessionTask{
    /**
     * The asset that this task downloads.
     */
    urlAsset: AVFoundation.AVURLAsset
    /**
     * The local file URL to where the task downloads the asset.
     */
    destinationURL: Foundation.URL
    /**
     * The configuration options for the task.
     */
    options: 
    /**
     * The time ranges of the downloaded media that are ready for playback.
     */
    loadedTimeRanges: Foundation.NSValue[]
}