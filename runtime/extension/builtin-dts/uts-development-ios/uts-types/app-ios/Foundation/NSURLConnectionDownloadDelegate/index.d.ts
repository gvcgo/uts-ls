import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that delegates of a URL connection created with Newsstand Kit implement to receive data associated with a download.
 */
export interface NSURLConnectionDownloadDelegate<NSURLConnectionDownloadDelegate> extends NSURLConnectionDelegate, NSObjectProtocol{
    /**
     * Sent to the delegate to deliver progress information for a download of a URL asset to a destination file.
     * @paramLabel _
     * @paramLabel didWriteData
     * @paramLabel totalBytesWritten
     * @paramLabel expectedTotalBytes
     */
    connection<NSURLConnectionDownloadDelegate>(param1: Foundation.NSURLConnection, didWriteData: Swift.Int64, totalBytesWritten: Swift.Int64, expectedTotalBytes: Swift.Int64): void;
    /**
     * Sent to the delegate when an URL connection resumes downloading a URL asset that was earlier suspended. 
     * @paramLabel _
     * @paramLabel totalBytesWritten
     * @paramLabel expectedTotalBytes
     */
    connectionDidResumeDownloading<NSURLConnectionDownloadDelegate>(param1: Foundation.NSURLConnection, totalBytesWritten: Swift.Int64, expectedTotalBytes: Swift.Int64): void;
    /**
     * Sent to the delegate when the URL connection has successfully downloaded the URL asset to a destination file.
     * @paramLabel _
     * @paramLabel destinationURL
     */
    connectionDidFinishDownloading<NSURLConnectionDownloadDelegate>(param1: Foundation.NSURLConnection, destinationURL: Foundation.URL): void;
}