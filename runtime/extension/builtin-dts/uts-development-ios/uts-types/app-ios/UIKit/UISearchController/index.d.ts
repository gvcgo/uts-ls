export * from "./ScopeBarActivation"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that manages the display of search results based on interactions with a search bar.
 */
export class UISearchController extends UIKit.UIViewController{
    /**
     * Returns an initialized view controller with the nib file in the specified bundle.
     * @paramLabel searchResultsController
     */
    constructor(searchResultsController: UIKit.UIViewController);
    /**
     * Returns an initialized view controller with the nib file in the specified bundle.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Returns an initialized view controller with the nib file in the specified bundle.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The object responsible for updating the contents of the search results controller.
     */
    searchResultsUpdater: UIKit.UISearchResultsUpdating
    /**
     * The presented state of the search interface.
     */
    isActive: Swift.Bool
    /**
     * The search controller’s delegate.
     */
    delegate: UIKit.UISearchControllerDelegate
    /**
     * A Boolean indicating whether to dim the underlying content during a search.
     */
    dimsBackgroundDuringPresentation: Swift.Bool
    /**
     * A Boolean indicating whether to obscure the underlying content during a search.
     */
    obscuresBackgroundDuringPresentation: Swift.Bool
    /**
     * A Boolean indicating whether to hide the navigation bar when searching.
     */
    hidesNavigationBarDuringPresentation: Swift.Bool
    /**
     * The view controller that displays the results of the search.
     */
    searchResultsController: UIKit.UIViewController
    /**
     * The search bar to install in your interface.
     */
    searchBar: UIKit.UISearchBar
    /**
     * The placement of the search bar in the navigation bar.
     */
    searchBarPlacement: UIKit.UINavigationItem.SearchBarPlacement
    /**
     * A Boolean indicating whether the search controller manages the visibility of its results controller.
     */
    automaticallyShowsSearchResultsController: Swift.Bool
    /**
     * A Boolean indicating whether the search results controller is visible when the search controller is active.
     */
    showsSearchResultsController: Swift.Bool
    /**
     * A Boolean indicating whether the search controller manages the visibility of the search bar’s cancel button.
     */
    automaticallyShowsCancelButton: Swift.Bool
    /**
     * A Boolean indicating whether the search controller manages the visibility of the search bar’s scope bar.
     */
    automaticallyShowsScopeBar: Swift.Bool
    /**
     * A mode that determines when the search controller shows and hides the scope bar.
     */
    scopeBarActivation: UIKit.UISearchController.ScopeBarActivation
    /**
     * A list of suggestions to offer as shortcuts below the search field.
     */
    searchSuggestions: UIKit.UISearchSuggestion[]
    /**
     * A Boolean value you use to specify whether the search controller prevents search suggestions from displaying for a stacked search bar.
     */
    ignoresSearchSuggestionsForSearchBarPlacementStacked: Swift.Bool
    /**
     * Returns an initialized view controller with the nib file in the specified bundle.
     */
    constructor();
}