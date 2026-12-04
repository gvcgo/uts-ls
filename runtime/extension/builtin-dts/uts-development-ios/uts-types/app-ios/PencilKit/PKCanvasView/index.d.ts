import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as PencilKit from 'PencilKit';

/**
 * A view that captures Apple Pencil input and displays the rendered results in an iOS app.
 */
export class PKCanvasView extends UIKit.UIScrollView{
    /**
     * The object you use to respond to changes in the drawn content or with the selected tool.
     */
    delegate: PencilKit.PKCanvasViewDelegate
    /**
     * The data object that the canvas uses to store drawn content.
     */
    drawing: PencilKit.PKDrawing
    /**
     * A Boolean value that indicates whether a ruler view is visible on the canvas.
     */
    isRulerActive: Swift.Bool
    /**
     * The gesture recognizer that the canvas uses to track touch events.
     */
    drawingGestureRecognizer: UIKit.UIGestureRecognizer
    /**
     * A Boolean value that indicates whether the canvas accepts input from the user’s finger in addition to Apple Pencil.
     */
    allowsFingerDrawing: Swift.Bool
    /**
     * The policy that controls the types of touches allowed when drawing on the canvas.
     */
    drawingPolicy: PencilKit.PKCanvasViewDrawingPolicy
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
    /**
     * The currently selected tool used for drawing.
     */
    tool: PencilKit.PKTool
}