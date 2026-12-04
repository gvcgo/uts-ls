import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NewsstandKit from 'NewsstandKit';

/**
 * An instance of the 
 class represents an asset that is being downloaded (or has downloaded) for an issue of a Newsstand application. 
 */
export class NKAssetDownload extends ObjectiveC.NSObject{
    /**
     * The issue associated with the asset download.
     */
    issue: NewsstandKit.NKIssue
    /**
     * An identifier for the downloaded asset.
     */
    identifier: Swift.String
    /**
     * Application-specific information that is saved with the asset-download object.
     */
    userInfo: 
    /**
     * The URL request associated with the asset download.
     */
    urlRequest: Foundation.URLRequest
    /**
     * Returns a connection object and starts downloading the issue asset with a specified delegate to handle callbacks.
     * @paramLabel with
     */
    download(_with: Foundation.NSURLConnectionDownloadDelegate): Foundation.NSURLConnection;
    constructor();
}