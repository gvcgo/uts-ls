import * as UIKit from 'UIKit';

/**
 * A set of delegate methods for search controller objects.
 */
export interface UISearchControllerDelegate<UISearchControllerDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that the system is about to automatically display the search controller.
     * @paramLabel _
     */
    willPresentSearchController<UISearchControllerDelegate>(param1: UIKit.UISearchController): void;
    /**
     * Notifies the delegate when the system completes automatic presentation of the search controller.
     * @paramLabel _
     */
    didPresentSearchController<UISearchControllerDelegate>(param1: UIKit.UISearchController): void;
    /**
     * Notifies the delegate that the system is about to automatically dismiss the search controller.
     * @paramLabel _
     */
    willDismissSearchController<UISearchControllerDelegate>(param1: UIKit.UISearchController): void;
    /**
     * Notifies the delegate when the system completes automatic dismissal of the search controller.
     * @paramLabel _
     */
    didDismissSearchController<UISearchControllerDelegate>(param1: UIKit.UISearchController): void;
    /**
     * Presents the designated search controller.
     * @paramLabel _
     */
    presentSearchController<UISearchControllerDelegate>(param1: UIKit.UISearchController): void;
    /**
     * Notifies the delegate before the search bar placement changes.
     * @paramLabel _
     * @paramLabel willChangeTo
     */
    searchController<UISearchControllerDelegate>(param1: UIKit.UISearchController, willChangeTo: UIKit.UINavigationItem.SearchBarPlacement): void;
    /**
     * Notifies the delegate before the search bar placement changes.
     * @paramLabel _
     * @paramLabel didChangeFrom
     */
    searchController<UISearchControllerDelegate>(param1: UIKit.UISearchController, didChangeFrom: UIKit.UINavigationItem.SearchBarPlacement): void;
}