import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Values that describe the iCloud storage state of a file.
 */
export class URLUbiquitousItemDownloadingStatus{
    /**
     * Creates a download status instance from the provided constant string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * This item has not been downloaded yet. Use 
 to download it.
     */
    static notDownloaded: Foundation.URLUbiquitousItemDownloadingStatus
    /**
     * A local copy of this item exists, but it is stale. The most recent version will be downloaded as soon as possible.
     */
    static downloaded: Foundation.URLUbiquitousItemDownloadingStatus
    /**
     * A local copy of this item exists and is the most up-to-date version known to the device.
     */
    static current: Foundation.URLUbiquitousItemDownloadingStatus
}