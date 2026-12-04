import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of optional methods that delegates of layout manager objects implement.
 */
export interface NSLayoutManagerDelegate<NSLayoutManagerDelegate> extends NSObjectProtocol{
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel shouldGenerateGlyphs
     * @paramLabel properties
     * @paramLabel characterIndexes
     * @paramLabel font
     * @paramLabel forGlyphRange
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, shouldGenerateGlyphs: Swift.UnsafePointer<Swift.UInt16>, properties: Swift.UnsafePointer<UIKit.NSLayoutManager.GlyphProperty>, characterIndexes: Swift.UnsafePointer<Swift.Int>, font: UIKit.UIFont, forGlyphRange: Foundation._NSRange): Swift.Int;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel lineSpacingAfterGlyphAt
     * @paramLabel withProposedLineFragmentRect
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, lineSpacingAfterGlyphAt: Swift.Int, withProposedLineFragmentRect: CoreFoundation.CGRect): CoreGraphics.CGFloat;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel paragraphSpacingBeforeGlyphAt
     * @paramLabel withProposedLineFragmentRect
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, paragraphSpacingBeforeGlyphAt: Swift.Int, withProposedLineFragmentRect: CoreFoundation.CGRect): CoreGraphics.CGFloat;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel paragraphSpacingAfterGlyphAt
     * @paramLabel withProposedLineFragmentRect
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, paragraphSpacingAfterGlyphAt: Swift.Int, withProposedLineFragmentRect: CoreFoundation.CGRect): CoreGraphics.CGFloat;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel shouldUse
     * @paramLabel forControlCharacterAt
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, shouldUse: UIKit.NSLayoutManager.ControlCharacterAction, forControlCharacterAt: Swift.Int): UIKit.NSLayoutManager.ControlCharacterAction;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel shouldBreakLineByWordBeforeCharacterAt
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, shouldBreakLineByWordBeforeCharacterAt: Swift.Int): Swift.Bool;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel shouldBreakLineByHyphenatingBeforeCharacterAt
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, shouldBreakLineByHyphenatingBeforeCharacterAt: Swift.Int): Swift.Bool;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel boundingBoxForControlGlyphAt
     * @paramLabel for
     * @paramLabel proposedLineFragment
     * @paramLabel glyphPosition
     * @paramLabel characterIndex
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, boundingBoxForControlGlyphAt: Swift.Int, _for: UIKit.NSTextContainer, proposedLineFragment: CoreFoundation.CGRect, glyphPosition: CoreFoundation.CGPoint, characterIndex: Swift.Int): CoreFoundation.CGRect;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel shouldSetLineFragmentRect
     * @paramLabel lineFragmentUsedRect
     * @paramLabel baselineOffset
     * @paramLabel in
     * @paramLabel forGlyphRange
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, shouldSetLineFragmentRect: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, lineFragmentUsedRect: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, baselineOffset: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, _in: UIKit.NSTextContainer, forGlyphRange: Foundation._NSRange): Swift.Bool;
    /**
     * Informs the delegate when the specified layout manager invalidates layout information (not glyph information).
     * @paramLabel _
     */
    layoutManagerDidInvalidateLayout<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager): void;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel didCompleteLayoutFor
     * @paramLabel atEnd
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, didCompleteLayoutFor: UIKit.NSTextContainer, atEnd: Swift.Bool): void;
    /**
     * Customizes the line fragment geometry before committing it to the layout cache. 
     * @paramLabel _
     * @paramLabel textContainer
     * @paramLabel didChangeGeometryFrom
     */
    layoutManager<NSLayoutManagerDelegate>(param1: UIKit.NSLayoutManager, textContainer: UIKit.NSTextContainer, didChangeGeometryFrom: CoreFoundation.CGSize): void;
}