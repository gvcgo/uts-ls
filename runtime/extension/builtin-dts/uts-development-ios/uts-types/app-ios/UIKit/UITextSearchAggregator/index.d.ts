import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class UITextSearchAggregator<DocumentIdentifier>{
    /**
     * An ordered set of all the text ranges that match the search.
     */
    allFoundRanges: UIKit.UITextRange[]
    /**
     * Adds a text range to the set of matches.
     * @paramLabel _
     * @paramLabel searchString
     * @paramLabel document
     */
    foundRange<DocumentIdentifier>(param1: UIKit.UITextRange, searchString: Swift.String, document: DocumentIdentifier): void;
    /**
     * Removes a text range from the set of matches.
     * @paramLabel _
     * @paramLabel document
     */
    invalidateFoundRange<DocumentIdentifier>(param1: UIKit.UITextRange, document: DocumentIdentifier): void;
    /**
     * Invalidates all currently shown ranges.
     */
    invalidate<DocumentIdentifier>(): void;
    /**
     * Finishes the search for text ranges.
     */
    finishedSearching<DocumentIdentifier>(): void;
}