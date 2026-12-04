export * from "./SearchResultDisplayStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An abstract base class that manages the state, presentation, and behavior for a search that the find interaction initiates.
 */
export class UIFindSession extends ObjectiveC.NSObject{
    /**
     * The total number of results the search matches.
     */
    resultCount: Swift.Int
    /**
     * The index of the result the find panel highlights.
     */
    highlightedResultIndex: Swift.Int
    /**
     * The information the find panel includes in the summary of found results.
     */
    searchResultDisplayStyle: UIKit.UIFindSession.SearchResultDisplayStyle
    /**
     * A Boolean value that indicates whether to allow replacing find panel results.
     */
    supportsReplacement: Swift.Bool
    /**
     * A Boolean value that indicates whether to allow replacing the result the find panel is highlighting.
     */
    allowsReplacementForCurrentlyHighlightedResult: Swift.Bool
    /**
     * Initiates a search for the query string you provide.
     * @paramLabel query
     * @paramLabel options
     */
    performSearch(query: Swift.String, options: UIKit.UITextSearchOptions): void;
    /**
     * Replaces a single instance of the query string with the replacement string you provide.
     * @paramLabel query
     * @paramLabel replacementString
     * @paramLabel options
     */
    performSingleReplacement(query: Swift.String, replacementString: Swift.String, options: UIKit.UITextSearchOptions): void;
    /**
     * Replaces all matching instances of the query string with the replacement string you provide.
     * @paramLabel searchQuery
     * @paramLabel replacementString
     * @paramLabel options
     */
    replaceAll(searchQuery: Swift.String, replacementString: Swift.String, options: UIKit.UITextSearchOptions): void;
    /**
     * Updates the highlighted result to the next or previous match.
     * @paramLabel in
     */
    highlightNextResult(_in: UIKit.UITextStorageDirection): void;
    /**
     * Invalidates the found ranges and updates the system find panel.
     */
    invalidateFoundResults(): void;
    /**
     * A Boolean value that indicates whether to allow replacing the result the find panel is highlighting.
     */
    allowsReplacement: Swift.Bool
    constructor();
}