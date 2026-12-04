import * as Swift from 'Swift';
import * as Self from 'Self';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The methods you use on a find session’s searchable objects to perform search operations and decorate the found text results.
 */
export interface UITextSearching<UITextSearching, Self.DocumentIdentifier> extends NSObjectProtocol{
    /**
     * The range of selected text in a document.
     */
    selectedTextRange: UIKit.UITextRange
    /**
     * Compares documents containing matching ranges from the set the aggregator provides to determine navigation order.
     * @paramLabel _
     * @paramLabel toRange
     * @paramLabel document
     */
    compare<UITextSearching>(param1: UIKit.UITextRange, toRange: UIKit.UITextRange, document: Self.DocumentIdentifier): Foundation.ComparisonResult;
    /**
     * Searches for ranges of text matching the string across all searchable documents and collects results in the aggregator.
     * @paramLabel queryString
     * @paramLabel options
     * @paramLabel resultAggregator
     */
    performTextSearch<UITextSearching>(queryString: Swift.String, options: UIKit.UITextSearchOptions, resultAggregator: UIKit.UITextSearchAggregator<Self.DocumentIdentifier>): void;
    /**
     * Applies the style to a specific text range to indicate found and highlighted results.
     * @paramLabel foundTextRange
     * @paramLabel document
     * @paramLabel usingStyle
     */
    decorate<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier, usingStyle: UIKit.UITextSearchFoundTextStyle): void;
    /**
     * Clears the style from all found and highlighted results.
     */
    clearAllDecoratedFoundText<UITextSearching>(): void;
    /**
     * A Boolean value that indicates whether the searchable object supports replacing text.
     */
    supportsTextReplacement: Swift.Bool
    /**
     * Determines whether the searchable object allows replacing the text range you provide.
     * @paramLabel foundTextRange
     * @paramLabel document
     * @paramLabel withText
     */
    shouldReplace<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier, withText: Swift.String): Swift.Bool;
    /**
     * Informs the searchable object to replace the text range for the highlighted search result.
     * @paramLabel foundTextRange
     * @paramLabel document
     * @paramLabel withText
     */
    replace<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier, withText: Swift.String): void;
    /**
     * Informs the searchable object to replace all matching text across all searchable documents.
     * @paramLabel queryString
     * @paramLabel options
     * @paramLabel withText
     */
    replaceAll<UITextSearching>(queryString: Swift.String, options: UIKit.UITextSearchOptions, withText: Swift.String): void;
    /**
     * Informs the searchable object when the highlighted search result is about to change.
     * @paramLabel foundTextRange
     * @paramLabel document
     */
    willHighlight<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier): void;
    /**
     * Scrolls to the containing view to make the text range visible.
     * @paramLabel _
     * @paramLabel inDocument
     */
    scrollRangeToVisible<UITextSearching>(param1: UIKit.UITextRange, inDocument: Self.DocumentIdentifier): void;
    /**
     * The object that uniquely identifies the specific document with selected text.
     */
    selectedTextSearchDocument: Self.DocumentIdentifier
    /**
     * Compares documents containing matching ranges from the set the aggregator provides to determine navigation order.
     * @paramLabel document
     * @paramLabel toDocument
     */
    compare<UITextSearching>(document: Self.DocumentIdentifier, toDocument: Self.DocumentIdentifier): Foundation.ComparisonResult;
    /**
     * A Boolean value that indicates whether the searchable object supports replacing text.
     */
    supportsTextReplacement: Swift.Bool
    /**
     * Determines whether the searchable object allows replacing the text range you provide.
     * @paramLabel foundTextRange
     * @paramLabel document
     * @paramLabel withText
     */
    shouldReplace<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier, withText: Swift.String): Swift.Bool;
    /**
     * Informs the searchable object to replace the text range for the highlighted search result.
     * @paramLabel foundTextRange
     * @paramLabel document
     * @paramLabel withText
     */
    replace<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier, withText: Swift.String): void;
    /**
     * Informs the searchable object to replace all matching text across all searchable documents.
     * @paramLabel queryString
     * @paramLabel options
     * @paramLabel withText
     */
    replaceAll<UITextSearching>(queryString: Swift.String, options: UIKit.UITextSearchOptions, withText: Swift.String): void;
    /**
     * Informs the searchable object when the highlighted search result is about to change.
     * @paramLabel foundTextRange
     * @paramLabel document
     */
    willHighlight<UITextSearching>(foundTextRange: UIKit.UITextRange, document: Self.DocumentIdentifier): void;
    /**
     * Scrolls to the containing view to make the text range visible.
     * @paramLabel _
     * @paramLabel inDocument
     */
    scrollRangeToVisible<UITextSearching>(param1: UIKit.UITextRange, inDocument: Self.DocumentIdentifier): void;
    /**
     * The object that uniquely identifies the specific document with selected text.
     */
    selectedTextSearchDocument: Self.DocumentIdentifier
    /**
     * Compares documents containing matching ranges from the set the aggregator provides to determine navigation order.
     * @paramLabel document
     * @paramLabel toDocument
     */
    compare<UITextSearching>(document: Self.DocumentIdentifier, toDocument: Self.DocumentIdentifier): Foundation.ComparisonResult;
}