import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as NewsstandKit from 'NewsstandKit';

/**
 * An instance of the 
 class represents an issue of a newsstand content application.
 */
export class NKIssue extends ObjectiveC.NSObject{
    /**
     * Returns the assets that are currently downloading for the newsstand issue.
     */
    downloadingAssets: NewsstandKit.NKAssetDownload[]
    /**
     * The location in the application sandbox where issue content should be stored.
     */
    contentURL: Foundation.URL
    /**
     * The status of the newsstand issue.
     */
    status: NewsstandKit.NKIssueContentStatus
    /**
     * The name of the newsstand issue.
     */
    name: Swift.String
    /**
     * The date of the newsstand issue.
     */
    date: Foundation.Date
    /**
     * Adds an asset to the list of assets to be downloaded and returns an instance representing that asset.
     * @paramLabel with
     */
    addAsset(_with: Foundation.URLRequest): NewsstandKit.NKAssetDownload;
    constructor();
}