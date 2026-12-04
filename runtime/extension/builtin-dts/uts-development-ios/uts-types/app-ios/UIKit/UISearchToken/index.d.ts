import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Search criteria in a search text field, represented by text and an optional icon.
 */
export class UISearchToken extends ObjectiveC.NSObject{
    /**
     * Creates a search token with the specified text and icon (if any).
     * @paramLabel icon
     * @paramLabel text
     */
    constructor(icon: UIKit.UIImage, text: Swift.String);
    /**
     * The object represented by the search token.
     */
    representedObject: any
}