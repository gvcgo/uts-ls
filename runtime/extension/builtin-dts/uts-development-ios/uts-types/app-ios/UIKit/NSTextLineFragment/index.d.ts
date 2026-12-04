import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A class that represents a line fragment as a single textual layout and rendering unit inside a text layout fragment.
 */
export class NSTextLineFragment extends ObjectiveC.NSObject{
    /**
     * Creates a new line fragment using the string, attributes, and range you provide.
     * @paramLabel attributedString
     * @paramLabel range
     */
    constructor(attributedString: Foundation.NSAttributedString, range: Foundation._NSRange);
    /**
     * Creates a new line fragment using the string, attributes, and range you provide.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new line fragment using the string, attributes, and range you provide.
     * @paramLabel string
     * @paramLabel attributes
     * @paramLabel range
     */
    constructor(_string: Swift.String, attributes: , range: Foundation._NSRange);
    /**
     * The source attributed string.
     */
    attributedString: Foundation.NSAttributedString
    /**
     * The string range for the source attributed string that corresponds to this line fragment.
     */
    characterRange: Foundation._NSRange
    /**
     * The typographic bounds that specifies the dimensions of the line fragment for laying out line fragments to each other.
     */
    typographicBounds: CoreFoundation.CGRect
    /**
     * Rendering origin for the left-most glyph in the line fragment coordinate system.
     */
    glyphOrigin: CoreFoundation.CGPoint
    /**
     * Renders the line fragment contents at the rendering origin.
     * @paramLabel at
     * @paramLabel in
     */
    draw(at: CoreFoundation.CGPoint, _in: CoreGraphics.CGContext): void;
    /**
     * Returns the location of the character at the specified index.
     * @paramLabel at
     */
    locationForCharacter(at: Swift.Int): CoreFoundation.CGPoint;
    /**
     * Returns character index for a point inside the line fragment coordinate system.
     * @paramLabel for
     */
    characterIndex(_for: CoreFoundation.CGPoint): Swift.Int;
    /**
     * Returns character index for a point inside the line fragment coordinate system.
     * @paramLabel for
     */
    fractionOfDistanceThroughGlyph(_for: CoreFoundation.CGPoint): CoreGraphics.CGFloat;
}