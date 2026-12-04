import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A set of methods that defines an interface for providing persistent references to data objects in your app.
 */
export interface UIDataSourceModelAssociation<UIDataSourceModelAssociation>{
    /**
     * Returns the string that uniquely identifies the data at the specified location in the view.
     * @paramLabel at
     * @paramLabel in
     */
    modelIdentifierForElement<UIDataSourceModelAssociation>(at: Foundation.IndexPath, _in: UIKit.UIView): Swift.String;
    /**
     * Returns the current index of the data object with the specified identifier.
     * @paramLabel withModelIdentifier
     * @paramLabel in
     */
    indexPathForElement<UIDataSourceModelAssociation>(withModelIdentifier: Swift.String, _in: UIKit.UIView): Foundation.IndexPath;
}