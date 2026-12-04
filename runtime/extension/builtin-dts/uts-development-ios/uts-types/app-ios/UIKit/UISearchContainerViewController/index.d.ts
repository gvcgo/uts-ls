import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that manages the presentation of search results in your interface.
 */
export class UISearchContainerViewController extends UIKit.UIViewController{
    /**
     * The search controller the search container view controller manages.
     */
    searchController: UIKit.UISearchController
    /**
     * Initializes and returns a search container view controller with the specified search controller object.
     * @paramLabel searchController
     */
    constructor(searchController: UIKit.UISearchController);
    /**
     * Initializes and returns a search container view controller with the specified search controller object.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes and returns a search container view controller with the specified search controller object.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes and returns a search container view controller with the specified search controller object.
     */
    constructor();
}