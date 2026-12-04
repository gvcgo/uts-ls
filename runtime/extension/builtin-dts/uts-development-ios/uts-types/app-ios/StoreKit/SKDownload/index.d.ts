import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * Downloadable content associated with a product.
 */
export class SKDownload extends ObjectiveC.NSObject{
    /**
     * The current state of the download object.
     */
    state: StoreKit.SKDownloadState
    /**
     * The current state of the download object.
     */
    downloadState: StoreKit.SKDownloadState
    /**
     * The length of the downloadable content, in bytes.
     */
    contentLength: Swift.Int64
    /**
     * The length of the downloadable content, in bytes.
     */
    expectedContentLength: Swift.Int64
    /**
     * A string that uniquely identifies the downloadable content.
     */
    contentIdentifier: Swift.String
    /**
     * The local location of the downloaded file.
     */
    contentURL: Foundation.URL
    /**
     * A string that identifies which version of the content is available for download.
     */
    contentVersion: Swift.String
    /**
     * The error that prevented the content from being downloaded.
     */
    error: Error
    /**
     * A value that indicates how much of the file has been downloaded.
     */
    progress: Swift.Float
    /**
     * An estimated time, in seconds, to finish downloading the content.
     */
    timeRemaining: Swift.Double
    /**
     * The transaction associated with the downloadable file.
     */
    transaction: StoreKit.SKPaymentTransaction
    constructor();
}