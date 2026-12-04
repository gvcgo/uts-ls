import * as UIKit from 'UIKit';

/**
 * A set of methods that let you update search results based on information the user enters into the search bar.
 */
export interface UISearchResultsUpdating<UISearchResultsUpdating> extends NSObjectProtocol{
    /**
     * Asks the object to update the search results for a specified controller after the user selects a search suggestion.
     * @paramLabel for
     */
    updateSearchResults<UISearchResultsUpdating>(_for: UIKit.UISearchController): void;
    /**
     * Asks the object to update the search results for a specified controller after the user selects a search suggestion.
     * @paramLabel for
     * @paramLabel selecting
     */
    updateSearchResults<UISearchResultsUpdating>(_for: UIKit.UISearchController, selecting: UIKit.UISearchSuggestion): void;
}