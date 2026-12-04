import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view for displaying and editing text and search tokens.
 */
export class UISearchTextField extends UIKit.UITextField{
    /**
     * The collection of tokens in the search text field.
     */
    tokens: UIKit.UISearchToken[]
    /**
     * Adds a search token at a specific index.
     * @paramLabel _
     * @paramLabel at
     */
    insertToken(param1: UIKit.UISearchToken, at: Swift.Int): void;
    /**
     * Removes a particular search token from the search text field.
     * @paramLabel at
     */
    removeToken(at: Swift.Int): void;
    /**
     * Converts a token index into a text position.
     * @paramLabel at
     */
    positionOfToken(at: Swift.Int): UIKit.UITextPosition;
    /**
     * Returns the search field’s tokens that are within a given range.
     * @paramLabel in
     */
    tokens(_in: UIKit.UITextRange): UIKit.UISearchToken[];
    /**
     * The range of the field’s text content.
     */
    textualRange: UIKit.UITextRange
    /**
     * Converts text in a search field into a search token.
     * @paramLabel of
     * @paramLabel with
     * @paramLabel at
     */
    replaceTextualPortion(of: UIKit.UITextRange, _with: UIKit.UISearchToken, at: Swift.Int): void;
    /**
     * The background color for all tokens in the search text field.
     */
    tokenBackgroundColor: UIKit.UIColor
    /**
     * A Boolean that indicates whether the user can remove tokens from the search field.
     */
    allowsDeletingTokens: Swift.Bool
    /**
     * A Boolean that indicates whether the user can copy or drag tokens from the search field.
     */
    allowsCopyingTokens: Swift.Bool
    /**
     * A list of suggestions to offer as shortcuts below the search field.
     */
    searchSuggestions: UIKit.UISearchSuggestion[]
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    constructor();
}