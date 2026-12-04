import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that defines methods that URL session instances call on their delegates to handle task-level events specific to download tasks.
 */
export interface URLSessionDownloadDelegate<URLSessionDownloadDelegate> extends URLSessionTaskDelegate, URLSessionDelegate, NSObjectProtocol{
    /**
     * Periodically informs the delegate about the download’s progress.
     * @paramLabel _
     * @paramLabel downloadTask
     * @paramLabel didFinishDownloadingTo
     */
    urlSession<URLSessionDownloadDelegate>(param1: Foundation.URLSession, downloadTask: Foundation.URLSessionDownloadTask, didFinishDownloadingTo: Foundation.URL): void;
    /**
     * Periodically informs the delegate about the download’s progress.
     * @paramLabel _
     * @paramLabel downloadTask
     * @paramLabel didWriteData
     * @paramLabel totalBytesWritten
     * @paramLabel totalBytesExpectedToWrite
     */
    urlSession<URLSessionDownloadDelegate>(param1: Foundation.URLSession, downloadTask: Foundation.URLSessionDownloadTask, didWriteData: Swift.Int64, totalBytesWritten: Swift.Int64, totalBytesExpectedToWrite: Swift.Int64): void;
    /**
     * Periodically informs the delegate about the download’s progress.
     * @paramLabel _
     * @paramLabel downloadTask
     * @paramLabel didResumeAtOffset
     * @paramLabel expectedTotalBytes
     */
    urlSession<URLSessionDownloadDelegate>(param1: Foundation.URLSession, downloadTask: Foundation.URLSessionDownloadTask, didResumeAtOffset: Swift.Int64, expectedTotalBytes: Swift.Int64): void;
}