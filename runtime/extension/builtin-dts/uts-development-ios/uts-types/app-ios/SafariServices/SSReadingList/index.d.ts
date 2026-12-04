import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SafariServices from 'SafariServices';

/**
 * An object for adding items to a user’s Safari Reading List.
 */
export class SSReadingList extends ObjectiveC.NSObject{
    static default(): SafariServices.SSReadingList;
    /**
     * Determines whether a URL can be added to the Reading List.
     * @paramLabel _
     */
    static supportsURL(param1: Foundation.URL): Swift.Bool;
    /**
     * Adds an item to the Reading List.
     * @paramLabel with
     * @paramLabel title
     * @paramLabel previewText
     */
    addItem(_with: Foundation.URL, title: Swift.String, previewText: Swift.String): void;
}