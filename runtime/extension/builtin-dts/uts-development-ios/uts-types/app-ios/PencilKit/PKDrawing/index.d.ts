import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as PencilKit from 'PencilKit';

/**
 * A structure representing the drawing information captured by a canvas view.
 */
export class PKDrawing{
    /**
     * Creates a drawing object and populates it with previously drawn content stored on disk.
     */
    constructor();
    /**
     * Creates a drawing object and populates it with previously drawn content stored on disk.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Returns a raw data representation of the rendered content.
     */
    dataRepresentation(): Foundation.Data;
    /**
     * The smallest rectangle used to represent the content’s bounds, taking into account line widths of that content.
     */
    bounds: CoreFoundation.CGRect
    /**
     * Returns an image object that contains the specified portion of the drawing.
     * @paramLabel from
     * @paramLabel scale
     */
    image(from: CoreFoundation.CGRect, scale: CoreGraphics.CGFloat): UIKit.UIImage;
    /**
     * Applies the specified transform to the contents of this drawing.
     * @paramLabel using
     */
    transform(using: CoreFoundation.CGAffineTransform): void;
    /**
     * Applies the specified transform and returns a new drawing.
     * @paramLabel using
     */
    transformed(using: CoreFoundation.CGAffineTransform): PencilKit.PKDrawing;
    /**
     * Appends the contents of the specified drawing object to an existing drawing object that you provide.
     * @paramLabel _
     */
    append(param1: PencilKit.PKDrawing): void;
    /**
     * Returns a new drawing created by appending the current drawing with another drawing you provide.
     * @paramLabel _
     */
    appending(param1: PencilKit.PKDrawing): PencilKit.PKDrawing;
    /**
     * Creates a drawing object and populates it with previously drawn content stored on disk.
     * @paramLabel strokes
     */
    constructor<S>(strokes: S);
    /**
     * The array of strokes that make up the drawing.
     */
    strokes: PencilKit.PKStroke[]
    /**
     * Creates a drawing object and populates it with previously drawn content stored on disk.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}