import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * The interface for the delegate of a search field.
 */
export interface UISearchTextFieldDelegate<UISearchTextFieldDelegate> extends UITextFieldDelegate, NSObjectProtocol{
    /**
     * Tells the delegate when a person selects a search suggestion in the search text field.
     * @paramLabel _
     * @paramLabel itemProviderForCopying
     */
    searchTextField<UISearchTextFieldDelegate>(param1: UIKit.UISearchTextField, itemProviderForCopying: UIKit.UISearchToken): Foundation.NSItemProvider;
    /**
     * Tells the delegate when a person selects a search suggestion in the search text field.
     * @paramLabel _
     * @paramLabel didSelect
     */
    searchTextField<UISearchTextFieldDelegate>(param1: UIKit.UISearchTextField, didSelect: UIKit.UISearchSuggestion): void;
}