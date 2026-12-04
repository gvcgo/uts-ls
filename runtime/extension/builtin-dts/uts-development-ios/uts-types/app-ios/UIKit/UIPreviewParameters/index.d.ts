import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Additional parameters to use when animating a preview interface.
 */
export class UIPreviewParameters extends ObjectiveC.NSObject{
    /**
     * Creates a preview parameters object with information about the text you want to preview.
     */
    constructor();
    /**
     * Creates a preview parameters object with information about the text you want to preview.
     * @paramLabel textLineRects
     */
    constructor(textLineRects: Foundation.NSValue[]);
    /**
     * The portion of the view to show in the preview.
     */
    visiblePath: UIKit.UIBezierPath
    /**
     * The path to use for drawing the preview’s shadow.
     */
    shadowPath: UIKit.UIBezierPath
    /**
     * The background color to display behind the preview.
     */
    backgroundColor: UIKit.UIColor
}