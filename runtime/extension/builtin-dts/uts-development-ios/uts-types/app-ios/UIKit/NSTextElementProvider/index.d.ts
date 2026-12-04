import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A protocol the text content manager and its concrete subclasses conform to which defines the interface for interacting with custom content types of a text document.
 */
export interface NSTextElementProvider<NSTextElementProvider> extends NSObjectProtocol{
    /**
     * Describes the starting and ending locations for the document.
     */
    documentRange: UIKit.NSTextRange
    /**
     * Enumerates text elements starting at the text location you provide.
     * @paramLabel from
     * @paramLabel options
     * @paramLabel using
     */
    enumerateTextElements<NSTextElementProvider>(from: UIKit.NSTextLocation, options: UIKit.NSTextContentManager.EnumerationOptions, using: (param0: (UIKit.NSTextElement))=> Swift.Bool): UIKit.NSTextLocation;
    /**
     * Replaces the characters specified by range with the text elements you provide.
     * @paramLabel in
     * @paramLabel with
     */
    replaceContents<NSTextElementProvider>(_in: UIKit.NSTextRange, _with: UIKit.NSTextElement[]): void;
    /**
     * Synchronizes changes to the backing store.
     * @paramLabel _
     */
    synchronizeToBackingStore<NSTextElementProvider>(param1: (param0: (Error))=> void): void;
    /**
     * Synchronizes changes to the backing store.
     */
    synchronizeToBackingStore<NSTextElementProvider>(): void;
    /**
     * Returns a new location from location with offset you provide.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    location<NSTextElementProvider>(param1: UIKit.NSTextLocation, offsetBy: Swift.Int): UIKit.NSTextLocation;
    /**
     * Returns the offset between the two specified locations.
     * @paramLabel from
     * @paramLabel to
     */
    offset<NSTextElementProvider>(from: UIKit.NSTextLocation, to: UIKit.NSTextLocation): Swift.Int;
    /**
     * A method you implement if the location backing store requires manual adjustment after editing.
     * @paramLabel from
     * @paramLabel forEditingTextSelection
     */
    adjustedRange<NSTextElementProvider>(from: UIKit.NSTextRange, forEditingTextSelection: Swift.Bool): UIKit.NSTextRange;
}