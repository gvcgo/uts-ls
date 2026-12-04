import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of attributes that a selectable search suggestion must provide.
 */
export interface UISearchSuggestion<UISearchSuggestion> extends NSObjectProtocol{
    /**
     * A label for the suggestion, usually the search term the suggestion represents.
     */
    localizedSuggestion: Swift.String
    /**
     * A description of the suggestion.
     */
    localizedDescription: Swift.String
    /**
     * An image for display on the suggestion. 
     */
    iconImage: UIKit.UIImage
    /**
     * An attributed label for the suggestion, usually the search term the suggestion represents.
     */
    localizedAttributedSuggestion: Foundation.NSAttributedString
    /**
     * An object for tracking supplementary information about the search suggestion.
     */
    representedObject: any
}