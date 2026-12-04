import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A selectable search parameter.
 */
export class UISearchSuggestionItem extends ObjectiveC.NSObject{
    /**
     * Creates a search suggestion with the specified attributed label.
     * @paramLabel localizedSuggestion
     */
    constructor(localizedSuggestion: Swift.String);
    /**
     * Creates a search suggestion with the specified attributed label.
     * @paramLabel localizedSuggestion
     * @paramLabel localizedDescription
     */
    constructor(localizedSuggestion: Swift.String, localizedDescription: Swift.String);
    /**
     * Creates a search suggestion with the specified attributed label.
     * @paramLabel localizedSuggestion
     * @paramLabel localizedDescription
     * @paramLabel iconImage
     */
    constructor(localizedSuggestion: Swift.String, localizedDescription: Swift.String, iconImage: UIKit.UIImage);
    /**
     * Creates a search suggestion with the specified attributed label.
     * @paramLabel localizedAttributedSuggestion
     */
    constructor(localizedAttributedSuggestion: Foundation.NSAttributedString);
    /**
     * Creates a search suggestion with the specified attributed label.
     * @paramLabel localizedAttributedSuggestion
     * @paramLabel localizedDescription
     */
    constructor(localizedAttributedSuggestion: Foundation.NSAttributedString, localizedDescription: Swift.String);
    /**
     * Creates a search suggestion with the specified attributed label.
     * @paramLabel localizedAttributedSuggestion
     * @paramLabel localizedDescription
     * @paramLabel iconImage
     */
    constructor(localizedAttributedSuggestion: Foundation.NSAttributedString, localizedDescription: Swift.String, iconImage: UIKit.UIImage);
    /**
     * An attributed label for the suggestion, usually the search term the suggestion represents.
     */
    localizedAttributedSuggestion: Foundation.NSAttributedString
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
     * An object for tracking supplementary information about the search suggestion.
     */
    representedObject: any
    /**
     * Creates a search suggestion with the specified attributed label.
     */
    constructor();
}