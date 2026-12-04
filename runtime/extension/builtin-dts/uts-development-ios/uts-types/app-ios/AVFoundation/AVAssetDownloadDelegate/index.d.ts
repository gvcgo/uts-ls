import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';

/**
 * A protocol that defines the methods to implement to respond to asset-download events.
 */
export interface AVAssetDownloadDelegate<AVAssetDownloadDelegate> extends URLSessionTaskDelegate, URLSessionDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel assetDownloadTask
     * @paramLabel didFinishDownloadingTo
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, assetDownloadTask: AVFoundation.AVAssetDownloadTask, didFinishDownloadingTo: Foundation.URL): void;
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel assetDownloadTask
     * @paramLabel didLoad
     * @paramLabel totalTimeRangesLoaded
     * @paramLabel timeRangeExpectedToLoad
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, assetDownloadTask: AVFoundation.AVAssetDownloadTask, didLoad: CoreMedia.CMTimeRange, totalTimeRangesLoaded: Foundation.NSValue[], timeRangeExpectedToLoad: CoreMedia.CMTimeRange): void;
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel assetDownloadTask
     * @paramLabel didResolve
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, assetDownloadTask: AVFoundation.AVAssetDownloadTask, didResolve: AVFoundation.AVMediaSelection): void;
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel aggregateAssetDownloadTask
     * @paramLabel willDownloadTo
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, aggregateAssetDownloadTask: AVFoundation.AVAggregateAssetDownloadTask, willDownloadTo: Foundation.URL): void;
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel aggregateAssetDownloadTask
     * @paramLabel didCompleteFor
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, aggregateAssetDownloadTask: AVFoundation.AVAggregateAssetDownloadTask, didCompleteFor: AVFoundation.AVMediaSelection): void;
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel aggregateAssetDownloadTask
     * @paramLabel didLoad
     * @paramLabel totalTimeRangesLoaded
     * @paramLabel timeRangeExpectedToLoad
     * @paramLabel for
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, aggregateAssetDownloadTask: AVFoundation.AVAggregateAssetDownloadTask, didLoad: CoreMedia.CMTimeRange, totalTimeRangesLoaded: Foundation.NSValue[], timeRangeExpectedToLoad: CoreMedia.CMTimeRange, _for: AVFoundation.AVMediaSelection): void;
    /**
     * Tells the delegate that a child task finished downloading a media selection.
     * @paramLabel _
     * @paramLabel assetDownloadTask
     * @paramLabel willDownloadVariants
     */
    urlSession<AVAssetDownloadDelegate>(param1: Foundation.URLSession, assetDownloadTask: AVFoundation.AVAssetDownloadTask, willDownloadVariants: AVFoundation.AVAssetVariant[]): void;
}