import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A collection of optional methods that you implement to make a search bar control functional.
 */
export interface UISearchBarDelegate<UISearchBarDelegate> extends UIBarPositioningDelegate, NSObjectProtocol{
    /**
     * Asks the delegate if editing should begin in the specified search bar.
     * @paramLabel _
     */
    searchBarShouldBeginEditing<UISearchBarDelegate>(param1: UIKit.UISearchBar): Swift.Bool;
    /**
     * Tells the delegate when the user begins editing the search text.
     * @paramLabel _
     */
    searchBarTextDidBeginEditing<UISearchBarDelegate>(param1: UIKit.UISearchBar): void;
    /**
     * Asks the delegate if editing should stop in the specified search bar. 
     * @paramLabel _
     */
    searchBarShouldEndEditing<UISearchBarDelegate>(param1: UIKit.UISearchBar): Swift.Bool;
    /**
     * Tells the delegate that the user finished editing the search text.
     * @paramLabel _
     */
    searchBarTextDidEndEditing<UISearchBarDelegate>(param1: UIKit.UISearchBar): void;
    /**
     * Tells the delegate that the scope button selection changed.
     * @paramLabel _
     * @paramLabel textDidChange
     */
    searchBar<UISearchBarDelegate>(param1: UIKit.UISearchBar, textDidChange: Swift.String): void;
    /**
     * Tells the delegate that the scope button selection changed.
     * @paramLabel _
     * @paramLabel shouldChangeTextIn
     * @paramLabel replacementText
     */
    searchBar<UISearchBarDelegate>(param1: UIKit.UISearchBar, shouldChangeTextIn: Foundation._NSRange, replacementText: Swift.String): Swift.Bool;
    /**
     * Tells the delegate that the search button was tapped.
     * @paramLabel _
     */
    searchBarSearchButtonClicked<UISearchBarDelegate>(param1: UIKit.UISearchBar): void;
    /**
     * Tells the delegate that the bookmark button was tapped.
     * @paramLabel _
     */
    searchBarBookmarkButtonClicked<UISearchBarDelegate>(param1: UIKit.UISearchBar): void;
    /**
     * Tells the delegate that the cancel button was tapped.
     * @paramLabel _
     */
    searchBarCancelButtonClicked<UISearchBarDelegate>(param1: UIKit.UISearchBar): void;
    /**
     * Tells the delegate that the search results list button was tapped.
     * @paramLabel _
     */
    searchBarResultsListButtonClicked<UISearchBarDelegate>(param1: UIKit.UISearchBar): void;
    /**
     * Tells the delegate that the scope button selection changed.
     * @paramLabel _
     * @paramLabel selectedScopeButtonIndexDidChange
     */
    searchBar<UISearchBarDelegate>(param1: UIKit.UISearchBar, selectedScopeButtonIndexDidChange: Swift.Int): void;
}