import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * Methods to implement for an object that represents content that users read, such as a book or an article.
 */
export interface UIAccessibilityReadingContent<UIAccessibilityReadingContent>{
    /**
     * Returns the line number that contains the specified point.
     * @paramLabel for
     */
    accessibilityLineNumber<UIAccessibilityReadingContent>(_for: CoreFoundation.CGPoint): Swift.Int;
    /**
     * Returns the text associated with the specified line number.
     * @paramLabel forLineNumber
     */
    accessibilityContent<UIAccessibilityReadingContent>(forLineNumber: Swift.Int): Swift.String;
    /**
     * Returns the onscreen frame associated with the specified line number.
     * @paramLabel forLineNumber
     */
    accessibilityFrame<UIAccessibilityReadingContent>(forLineNumber: Swift.Int): CoreFoundation.CGRect;
    /**
     * Returns the text displayed on the current page.
     */
    accessibilityPageContent<UIAccessibilityReadingContent>(): Swift.String;
    /**
     * Returns the styled text associated with the specified line number.
     * @paramLabel forLineNumber
     */
    accessibilityAttributedContent<UIAccessibilityReadingContent>(forLineNumber: Swift.Int): Foundation.NSAttributedString;
    /**
     * Returns the styled text displayed on the current page.
     */
    accessibilityAttributedPageContent<UIAccessibilityReadingContent>(): Foundation.NSAttributedString;
}