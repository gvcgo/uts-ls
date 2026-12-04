import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NewsstandKit from 'NewsstandKit';

/**
 * An instance of the 
 class represents the library of issues for a newsstand content application. 
 */
export class NKLibrary extends ObjectiveC.NSObject{
    /**
     * Returns the current issues of the newsstand content library.
     */
    issues: NewsstandKit.NKIssue[]
    /**
     * The assets that are currently being downloaded for one or more issues of the newsstand content library.
     */
    downloadingAssets: NewsstandKit.NKAssetDownload[]
    /**
     * Accesses or sets the newsstand issue that the user is currently reading.
     */
    currentlyReadingIssue: NewsstandKit.NKIssue
    /**
     * Returns the shared instance representing the newsstand content library.
     */
    static shared(): NewsstandKit.NKLibrary;
    /**
     * Returns an issue of the newsstand content library specified by name.
     * @paramLabel withName
     */
    issue(withName: Swift.String): NewsstandKit.NKIssue;
    /**
     * Creates a newsstand issue and adds it to the content library.
     * @paramLabel withName
     * @paramLabel date
     */
    addIssue(withName: Swift.String, date: Foundation.Date): NewsstandKit.NKIssue;
    /**
     * Removes the specified issue from the newsstand content library.
     * @paramLabel _
     */
    removeIssue(param1: NewsstandKit.NKIssue): void;
    constructor();
}