export * from "./ControlCharacterAction"
export * from "./GlyphProperty"
export * from "./TextLayoutOrientation"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that coordinates the layout and display of text characters.
 */
export class NSLayoutManager extends ObjectiveC.NSObject{
    /**
     * Creates a layout manager from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a layout manager from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The text storage object that contains the content to lay out.
     */
    textStorage: UIKit.NSTextStorage
    /**
     * The current text containers of the layout manager.
     */
    textContainers: UIKit.NSTextContainer[]
    /**
     * Appends the specified text container to the series of text containers where the layout manager arranges text.
     * @paramLabel _
     */
    addTextContainer(param1: UIKit.NSTextContainer): void;
    /**
     * Inserts a text container at the specified index in the list of text containers.
     * @paramLabel _
     * @paramLabel at
     */
    insertTextContainer(param1: UIKit.NSTextContainer, at: Swift.Int): void;
    /**
     * Removes the text container at the specified index and invalidates the layout as necessary.
     * @paramLabel at
     */
    removeTextContainer(at: Swift.Int): void;
    /**
     * Invalidates the layout information, and possibly glyphs, for the specified text container and all subsequent text container objects.
     * @paramLabel _
     */
    textContainerChangedGeometry(param1: UIKit.NSTextContainer): void;
    /**
     * The layout manager’s delegate.
     */
    delegate: UIKit.NSLayoutManagerDelegate
    /**
     * A Boolean value that indicates whether to substitute visible glyphs for whitespace and other typically invisible characters.
     */
    showsInvisibleCharacters: Swift.Bool
    /**
     * A Boolean value that indicates whether the layout manager substitutes visible glyphs for control characters in the layout.
     */
    showsControlCharacters: Swift.Bool
    /**
     * A Boolean value that indicates whether the layout manager uses the leading of the font.
     */
    usesFontLeading: Swift.Bool
    /**
     * A Boolean value that indicates whether the layout manager allows noncontiguous layout.
     */
    allowsNonContiguousLayout: Swift.Bool
    /**
     * A Boolean value that indicates whether the layout manager currently has any areas of noncontiguous layout.
     */
    hasNonContiguousLayout: Swift.Bool
    /**
     * A Boolean value that indicates whether the layout manager avoids laying out unusually long or suspicious input.
     */
    limitsLayoutForSuspiciousContents: Swift.Bool
    /**
     * A Boolean value that indicates whether the layout manager uses the default hyphenation rules to wrap lines.
     */
    usesDefaultHyphenation: Swift.Bool
    /**
     * Invalidates and adjusts the glyphs in the specified character range. 
     * @paramLabel forCharacterRange
     * @paramLabel changeInLength
     * @paramLabel actualCharacterRange
     */
    invalidateGlyphs(forCharacterRange: Foundation._NSRange, changeInLength: Swift.Int, actualCharacterRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): void;
    /**
     * Invalidates the layout information for the glyphs that map to the specified character range.
     * @paramLabel forCharacterRange
     * @paramLabel actualCharacterRange
     */
    invalidateLayout(forCharacterRange: Foundation._NSRange, actualCharacterRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): void;
    /**
     * Invalidates a range of glyphs, requiring new layout information, and updates the appropriate regions of any text views that display those glyphs.
     * @paramLabel forCharacterRange
     */
    invalidateDisplay(forCharacterRange: Foundation._NSRange): void;
    /**
     * Invalidates a range of glyphs, requiring new layout information, and updates the appropriate regions of any text views that display those glyphs.
     * @paramLabel forGlyphRange
     */
    invalidateDisplay(forGlyphRange: Foundation._NSRange): void;
    /**
     * Notifies the layout manager when an edit action changes the contents of its text storage object.
     * @paramLabel for
     * @paramLabel edited
     * @paramLabel range
     * @paramLabel changeInLength
     * @paramLabel invalidatedRange
     */
    processEditing(_for: UIKit.NSTextStorage, edited: UIKit.NSTextStorage.EditActions, range: Foundation._NSRange, changeInLength: Swift.Int, invalidatedRange: Foundation._NSRange): void;
    /**
     * Forces the layout manager to generate glyphs for the specified glyph range if it hasn’t already. 
     * @paramLabel forCharacterRange
     */
    ensureGlyphs(forCharacterRange: Foundation._NSRange): void;
    /**
     * Forces the layout manager to generate glyphs for the specified glyph range if it hasn’t already. 
     * @paramLabel forGlyphRange
     */
    ensureGlyphs(forGlyphRange: Foundation._NSRange): void;
    /**
     * Forces the layout manager to perform layout for the specified text container if it hasn’t already. 
     * @paramLabel forCharacterRange
     */
    ensureLayout(forCharacterRange: Foundation._NSRange): void;
    /**
     * Forces the layout manager to perform layout for the specified text container if it hasn’t already. 
     * @paramLabel forGlyphRange
     */
    ensureLayout(forGlyphRange: Foundation._NSRange): void;
    /**
     * Forces the layout manager to perform layout for the specified text container if it hasn’t already. 
     * @paramLabel for
     */
    ensureLayout(_for: UIKit.NSTextContainer): void;
    /**
     * Forces the layout manager to perform layout for the specified text container if it hasn’t already. 
     * @paramLabel forBoundingRect
     * @paramLabel in
     */
    ensureLayout(forBoundingRect: CoreFoundation.CGRect, _in: UIKit.NSTextContainer): void;
    /**
     * Stores the initial glyphs and glyph properties for a character range.
     * @paramLabel _
     * @paramLabel properties
     * @paramLabel characterIndexes
     * @paramLabel font
     * @paramLabel forGlyphRange
     */
    setGlyphs(param1: Swift.UnsafePointer<Swift.UInt16>, properties: Swift.UnsafePointer<UIKit.NSLayoutManager.GlyphProperty>, characterIndexes: Swift.UnsafePointer<Swift.Int>, font: UIKit.UIFont, forGlyphRange: Foundation._NSRange): void;
    /**
     * The number of glyphs in the layout manager.
     */
    numberOfGlyphs: Swift.Int
    /**
     * Returns the glyph at the specified index along with information about whether the glyph index is valid.
     * @paramLabel at
     * @paramLabel isValidIndex
     */
    cgGlyph(at: Swift.Int, isValidIndex: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): Swift.UInt16;
    /**
     * Returns the glyph at the specified index along with information about whether the glyph index is valid.
     * @paramLabel at
     */
    cgGlyph(at: Swift.Int): Swift.UInt16;
    /**
     * Indicates whether the specified index refers to a valid glyph.
     * @paramLabel _
     */
    isValidGlyphIndex(param1: Swift.Int): Swift.Bool;
    /**
     * Returns the glyph property of the glyph at the specified index.
     * @paramLabel at
     */
    propertyForGlyph(at: Swift.Int): UIKit.NSLayoutManager.GlyphProperty;
    /**
     * Returns the index in the text storage for the first character of the specified glyph.
     * @paramLabel at
     */
    characterIndexForGlyph(at: Swift.Int): Swift.Int;
    /**
     * Returns the index of the first glyph of the character at the specified index.
     * @paramLabel at
     */
    glyphIndexForCharacter(at: Swift.Int): Swift.Int;
    /**
     * Fills a passed-in buffer with a sequence of glyphs.
     * @paramLabel in
     * @paramLabel glyphs
     * @paramLabel properties
     * @paramLabel characterIndexes
     * @paramLabel bidiLevels
     */
    getGlyphs(_in: Foundation._NSRange, glyphs: Swift.UnsafeMutablePointer<Swift.UInt16>, properties: Swift.UnsafeMutablePointer<UIKit.NSLayoutManager.GlyphProperty>, characterIndexes: Swift.UnsafeMutablePointer<Swift.Int>, bidiLevels: Swift.UnsafeMutablePointer<Swift.UInt8>): Swift.Int;
    /**
     * Associates a text container with the specified range of glyphs.
     * @paramLabel _
     * @paramLabel forGlyphRange
     */
    setTextContainer(param1: UIKit.NSTextContainer, forGlyphRange: Foundation._NSRange): void;
    /**
     * Associates the line fragment bounds for the specified range of glyphs.
     * @paramLabel _
     * @paramLabel forGlyphRange
     * @paramLabel usedRect
     */
    setLineFragmentRect(param1: CoreFoundation.CGRect, forGlyphRange: Foundation._NSRange, usedRect: CoreFoundation.CGRect): void;
    /**
     * Sets the bounds and container for the extra line fragment.
     * @paramLabel _
     * @paramLabel usedRect
     * @paramLabel textContainer
     */
    setExtraLineFragmentRect(param1: CoreFoundation.CGRect, usedRect: CoreFoundation.CGRect, textContainer: UIKit.NSTextContainer): void;
    /**
     * Sets the location for the first glyph in the specified range.
     * @paramLabel _
     * @paramLabel forStartOfGlyphRange
     */
    setLocation(param1: CoreFoundation.CGPoint, forStartOfGlyphRange: Foundation._NSRange): void;
    /**
     * Sets the visibility of the glyph at the specified index.
     * @paramLabel _
     * @paramLabel forGlyphAt
     */
    setNotShownAttribute(param1: Swift.Bool, forGlyphAt: Swift.Int): void;
    /**
     * Indicates whether the specified glyph exceeds the bounds of the line fragment for its layout.
     * @paramLabel _
     * @paramLabel forGlyphAt
     */
    setDrawsOutsideLineFragment(param1: Swift.Bool, forGlyphAt: Swift.Int): void;
    /**
     * Sets the size to use when drawing a glyph that represents an attachment. 
     * @paramLabel _
     * @paramLabel forGlyphRange
     */
    setAttachmentSize(param1: CoreFoundation.CGSize, forGlyphRange: Foundation._NSRange): void;
    /**
     * Returns the indexes for the first character and glyph that have invalid layout information.
     * @paramLabel _
     * @paramLabel glyphIndex
     */
    getFirstUnlaidCharacterIndex(param1: Swift.UnsafeMutablePointer<Swift.Int>, glyphIndex: Swift.UnsafeMutablePointer<Swift.Int>): void;
    /**
     * Returns the index for the first character in the layout manager that isn’t in the layout.
     */
    firstUnlaidCharacterIndex(): Swift.Int;
    /**
     * Returns the index for the first glyph in the layout manager that isn’t in the layout. 
     */
    firstUnlaidGlyphIndex(): Swift.Int;
    /**
     * Returns the text container that manages the layout for the specified glyph. 
     * @paramLabel forGlyphAt
     * @paramLabel effectiveRange
     */
    textContainer(forGlyphAt: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): UIKit.NSTextContainer;
    /**
     * Returns the text container that manages the layout for the specified glyph. 
     * @paramLabel forGlyphAt
     * @paramLabel effectiveRange
     * @paramLabel withoutAdditionalLayout
     */
    textContainer(forGlyphAt: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, withoutAdditionalLayout: Swift.Bool): UIKit.NSTextContainer;
    /**
     * Returns the bounding rectangle for the glyphs in the specified text container.
     * @paramLabel for
     */
    usedRect(_for: UIKit.NSTextContainer): CoreFoundation.CGRect;
    /**
     * Returns the line fragment rectangle that contains the glyph at the specified glyph index.
     * @paramLabel forGlyphAt
     * @paramLabel effectiveRange
     */
    lineFragmentRect(forGlyphAt: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): CoreFoundation.CGRect;
    /**
     * Returns the line fragment rectangle that contains the glyph at the specified glyph index.
     * @paramLabel forGlyphAt
     * @paramLabel effectiveRange
     * @paramLabel withoutAdditionalLayout
     */
    lineFragmentRect(forGlyphAt: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, withoutAdditionalLayout: Swift.Bool): CoreFoundation.CGRect;
    /**
     * Returns the usage rectangle for the line fragment and (optionally) returns the entire range of glyphs in that fragment.
     * @paramLabel forGlyphAt
     * @paramLabel effectiveRange
     */
    lineFragmentUsedRect(forGlyphAt: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): CoreFoundation.CGRect;
    /**
     * Returns the usage rectangle for the line fragment and (optionally) returns the entire range of glyphs in that fragment.
     * @paramLabel forGlyphAt
     * @paramLabel effectiveRange
     * @paramLabel withoutAdditionalLayout
     */
    lineFragmentUsedRect(forGlyphAt: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, withoutAdditionalLayout: Swift.Bool): CoreFoundation.CGRect;
    /**
     * The rectangle for the extra line fragment at the end of a document. 
     */
    extraLineFragmentRect: CoreFoundation.CGRect
    /**
     * The rectangle that encloses the insertion point in the extra line fragment rectangle.
     */
    extraLineFragmentUsedRect: CoreFoundation.CGRect
    /**
     * The text container for the extra line fragment rectangle.
     */
    extraLineFragmentTextContainer: UIKit.NSTextContainer
    /**
     * Returns the location for the specified glyph within its line fragment.
     * @paramLabel forGlyphAt
     */
    location(forGlyphAt: Swift.Int): CoreFoundation.CGPoint;
    /**
     * Indicates whether the glyph at the specified index has a visible representation.
     * @paramLabel forGlyphAt
     */
    notShownAttribute(forGlyphAt: Swift.Int): Swift.Bool;
    /**
     * Indicates whether the glyph draws outside its line fragment rectangle.
     * @paramLabel forGlyphAt
     */
    drawsOutsideLineFragment(forGlyphAt: Swift.Int): Swift.Bool;
    /**
     * Returns the size of the attachment glyph at the specified index. 
     * @paramLabel forGlyphAt
     */
    attachmentSize(forGlyphAt: Swift.Int): CoreFoundation.CGSize;
    /**
     * Returns the range of truncated glyphs for a line fragment that contains the specified index.
     * @paramLabel inLineFragmentForGlyphAt
     */
    truncatedGlyphRange(inLineFragmentForGlyphAt: Swift.Int): Foundation._NSRange;
    /**
     * Returns the range of glyphs that the specified range of characters generates.
     * @paramLabel forCharacterRange
     * @paramLabel actualCharacterRange
     */
    glyphRange(forCharacterRange: Foundation._NSRange, actualCharacterRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Foundation._NSRange;
    /**
     * Returns the range of characters that correspond to the glyphs in the specified glyph range.
     * @paramLabel forGlyphRange
     * @paramLabel actualGlyphRange
     */
    characterRange(forGlyphRange: Foundation._NSRange, actualGlyphRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Foundation._NSRange;
    /**
     * Returns the range of glyphs that the specified range of characters generates.
     * @paramLabel for
     */
    glyphRange(_for: UIKit.NSTextContainer): Foundation._NSRange;
    /**
     * Returns the range of displayable glyphs that surround the glyph at the specified index. 
     * @paramLabel ofNominallySpacedGlyphsContaining
     */
    range(ofNominallySpacedGlyphsContaining: Swift.Int): Foundation._NSRange;
    /**
     * Returns the bounding rectangle for the specified glyphs in a container. 
     * @paramLabel forGlyphRange
     * @paramLabel in
     */
    boundingRect(forGlyphRange: Foundation._NSRange, _in: UIKit.NSTextContainer): CoreFoundation.CGRect;
    /**
     * Returns the range of glyphs that the specified range of characters generates.
     * @paramLabel forBoundingRect
     * @paramLabel in
     */
    glyphRange(forBoundingRect: CoreFoundation.CGRect, _in: UIKit.NSTextContainer): Foundation._NSRange;
    /**
     * Returns the range of glyphs that the specified range of characters generates.
     * @paramLabel forBoundingRectWithoutAdditionalLayout
     * @paramLabel in
     */
    glyphRange(forBoundingRectWithoutAdditionalLayout: CoreFoundation.CGRect, _in: UIKit.NSTextContainer): Foundation._NSRange;
    /**
     * Returns the index of the glyph at the specified point using the container's coordinate system.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel fractionOfDistanceThroughGlyph
     */
    glyphIndex(_for: CoreFoundation.CGPoint, _in: UIKit.NSTextContainer, fractionOfDistanceThroughGlyph: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Int;
    /**
     * Returns the index of the glyph at the specified point using the container's coordinate system.
     * @paramLabel for
     * @paramLabel in
     */
    glyphIndex(_for: CoreFoundation.CGPoint, _in: UIKit.NSTextContainer): Swift.Int;
    /**
     * Returns the fraction of the distance between the glyph at the specified point and the next glyph.
     * @paramLabel for
     * @paramLabel in
     */
    fractionOfDistanceThroughGlyph(_for: CoreFoundation.CGPoint, _in: UIKit.NSTextContainer): CoreGraphics.CGFloat;
    /**
     * Returns the index of the character that lies beneath the specified point using the specified container's coordinate system.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel fractionOfDistanceBetweenInsertionPoints
     */
    characterIndex(_for: CoreFoundation.CGPoint, _in: UIKit.NSTextContainer, fractionOfDistanceBetweenInsertionPoints: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Int;
    /**
     * Returns insertion points in bulk for a specified line fragment.
     * @paramLabel forCharacterAt
     * @paramLabel alternatePositions
     * @paramLabel inDisplayOrder
     * @paramLabel positions
     * @paramLabel characterIndexes
     */
    getLineFragmentInsertionPoints(forCharacterAt: Swift.Int, alternatePositions: Swift.Bool, inDisplayOrder: Swift.Bool, positions: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, characterIndexes: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int;
    /**
     * Enumerates line fragments intersecting with the specified glyph range.
     * @paramLabel forGlyphRange
     * @paramLabel using
     */
    enumerateLineFragments(forGlyphRange: Foundation._NSRange, using: (param0: [CoreFoundation.CGRect, CoreFoundation.CGRect, UIKit.NSTextContainer, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Enumerates enclosing rectangles for the specified glyph range in a text container.
     * @paramLabel forGlyphRange
     * @paramLabel withinSelectedGlyphRange
     * @paramLabel in
     * @paramLabel using
     */
    enumerateEnclosingRects(forGlyphRange: Foundation._NSRange, withinSelectedGlyphRange: Foundation._NSRange, _in: UIKit.NSTextContainer, using: (param0: [CoreFoundation.CGRect, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Draws background marks for the specified glyphs, which must lie completely within a single text container.
     * @paramLabel forGlyphRange
     * @paramLabel at
     */
    drawBackground(forGlyphRange: Foundation._NSRange, at: CoreFoundation.CGPoint): void;
    /**
     * Draws the specified glyphs, which must lie completely within a single text container.
     * @paramLabel forGlyphRange
     * @paramLabel at
     */
    drawGlyphs(forGlyphRange: Foundation._NSRange, at: CoreFoundation.CGPoint): void;
    /**
     * Renders the glyphs at the specified positions, using the specified attributes.
     * @paramLabel _
     * @paramLabel positions
     * @paramLabel count
     * @paramLabel font
     * @paramLabel textMatrix
     * @paramLabel attributes
     * @paramLabel in
     */
    showCGGlyphs(param1: Swift.UnsafePointer<Swift.UInt16>, positions: Swift.UnsafePointer<CoreFoundation.CGPoint>, count: Swift.Int, font: UIKit.UIFont, textMatrix: CoreFoundation.CGAffineTransform, attributes: , _in: CoreGraphics.CGContext): void;
    /**
     * Fills background rectangles with a color.
     * @paramLabel _
     * @paramLabel count
     * @paramLabel forCharacterRange
     * @paramLabel color
     */
    fillBackgroundRectArray(param1: Swift.UnsafePointer<CoreFoundation.CGRect>, count: Swift.Int, forCharacterRange: Foundation._NSRange, color: UIKit.UIColor): void;
    /**
     * Draws underlining for the glyphs in a specified range.
     * @paramLabel forGlyphRange
     * @paramLabel underlineType
     * @paramLabel baselineOffset
     * @paramLabel lineFragmentRect
     * @paramLabel lineFragmentGlyphRange
     * @paramLabel containerOrigin
     */
    drawUnderline(forGlyphRange: Foundation._NSRange, underlineType: UIKit.NSUnderlineStyle, baselineOffset: CoreGraphics.CGFloat, lineFragmentRect: CoreFoundation.CGRect, lineFragmentGlyphRange: Foundation._NSRange, containerOrigin: CoreFoundation.CGPoint): void;
    /**
     * Calculates subranges to underline for the specified glyphs and draws the underlining as appropriate.
     * @paramLabel _
     * @paramLabel underlineType
     * @paramLabel lineFragmentRect
     * @paramLabel lineFragmentGlyphRange
     * @paramLabel containerOrigin
     */
    underlineGlyphRange(param1: Foundation._NSRange, underlineType: UIKit.NSUnderlineStyle, lineFragmentRect: CoreFoundation.CGRect, lineFragmentGlyphRange: Foundation._NSRange, containerOrigin: CoreFoundation.CGPoint): void;
    /**
     * Draws a strikethrough for the specified glyphs.
     * @paramLabel forGlyphRange
     * @paramLabel strikethroughType
     * @paramLabel baselineOffset
     * @paramLabel lineFragmentRect
     * @paramLabel lineFragmentGlyphRange
     * @paramLabel containerOrigin
     */
    drawStrikethrough(forGlyphRange: Foundation._NSRange, strikethroughType: UIKit.NSUnderlineStyle, baselineOffset: CoreGraphics.CGFloat, lineFragmentRect: CoreFoundation.CGRect, lineFragmentGlyphRange: Foundation._NSRange, containerOrigin: CoreFoundation.CGPoint): void;
    /**
     * Calculates and draws strikethrough for the specified glyphs. 
     * @paramLabel _
     * @paramLabel strikethroughType
     * @paramLabel lineFragmentRect
     * @paramLabel lineFragmentGlyphRange
     * @paramLabel containerOrigin
     */
    strikethroughGlyphRange(param1: Foundation._NSRange, strikethroughType: UIKit.NSUnderlineStyle, lineFragmentRect: CoreFoundation.CGRect, lineFragmentGlyphRange: Foundation._NSRange, containerOrigin: CoreFoundation.CGPoint): void;
    /**
     * Returns the glyph at a specified index, and optionally returns a flag indicating whether the requested index is valid.
     * @paramLabel at
     * @paramLabel isValidIndex
     */
    glyph(at: Swift.Int, isValidIndex: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): Swift.UInt16;
    /**
     * Returns the glyph at a specified index, and optionally returns a flag indicating whether the requested index is valid.
     * @paramLabel at
     */
    glyph(at: Swift.Int): Swift.UInt16;
    /**
     * The threshold controlling when hyphenation is done.
     */
    hyphenationFactor: CoreGraphics.CGFloat
    /**
     * Renders the glyphs at the specified positions, using the specified attributes.
     * @paramLabel _
     * @paramLabel positions
     * @paramLabel count
     * @paramLabel font
     * @paramLabel matrix
     * @paramLabel attributes
     * @paramLabel in
     */
    showCGGlyphs(param1: Swift.UnsafePointer<Swift.UInt16>, positions: Swift.UnsafePointer<CoreFoundation.CGPoint>, count: Swift.Int, font: UIKit.UIFont, matrix: CoreFoundation.CGAffineTransform, attributes: , _in: CoreGraphics.CGContext): void;
}