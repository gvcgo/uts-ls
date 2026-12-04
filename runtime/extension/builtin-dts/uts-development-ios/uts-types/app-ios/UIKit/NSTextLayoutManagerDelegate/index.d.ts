import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Optional methods that delegates implement to respond to layout changes.
 */
export interface NSTextLayoutManagerDelegate<NSTextLayoutManagerDelegate> extends NSObjectProtocol{
    /**
     * The method the framework calls to give the delegate an opportunity to return a custom text layout fragment.
     * @paramLabel _
     * @paramLabel textLayoutFragmentFor
     * @paramLabel in
     */
    textLayoutManager<NSTextLayoutManagerDelegate>(param1: UIKit.NSTextLayoutManager, textLayoutFragmentFor: UIKit.NSTextLocation, _in: UIKit.NSTextElement): UIKit.NSTextLayoutFragment;
    /**
     * The method the framework calls to give the delegate an opportunity to return a custom text layout fragment.
     * @paramLabel _
     * @paramLabel shouldBreakLineBefore
     * @paramLabel hyphenating
     */
    textLayoutManager<NSTextLayoutManagerDelegate>(param1: UIKit.NSTextLayoutManager, shouldBreakLineBefore: UIKit.NSTextLocation, hyphenating: Swift.Bool): Swift.Bool;
    /**
     * The method the framework calls to give the delegate an opportunity to return a custom text layout fragment.
     * @paramLabel _
     * @paramLabel renderingAttributesForLink
     * @paramLabel at
     * @paramLabel defaultAttributes
     */
    textLayoutManager<NSTextLayoutManagerDelegate>(param1: UIKit.NSTextLayoutManager, renderingAttributesForLink: any, at: UIKit.NSTextLocation, defaultAttributes: ): ;
}