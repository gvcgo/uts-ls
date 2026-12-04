import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as PencilKit from 'PencilKit';

/**
 * A data structure that contains the drawing information captured by a canvas view.
 */
export class PKDrawingReference extends ObjectiveC.NSObject{
    /**
     * Creates an empty drawing object.
     */
    constructor();
    /**
     * Creates an empty drawing object.
     * @paramLabel strokes
     */
    constructor(strokes: PencilKit.PKStroke[]);
    /**
     * Creates an empty drawing object.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Returns a representation of the rendered content as data.
     */
    dataRepresentation(): Foundation.Data;
    /**
     * An array of strokes used to represent the drawing.
     */
    strokes: PencilKit.PKStroke[]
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
     * Returns a new drawing object by applying the specified transform to a copy of the current object’s contents.
     * @paramLabel _
     */
    applying(param1: CoreFoundation.CGAffineTransform): PencilKit.PKDrawing;
    /**
     * Returns a new drawing created by appending the current drawing with another drawing you provide.
     * @paramLabel _
     */
    appending(param1: PencilKit.PKDrawing): PencilKit.PKDrawing;
    /**
     * Returns a copy of the current drawing with the strokes you provide appended.
     * @paramLabel _
     */
    appendingStrokes(param1: PencilKit.PKStroke[]): PencilKit.PKDrawing;
}