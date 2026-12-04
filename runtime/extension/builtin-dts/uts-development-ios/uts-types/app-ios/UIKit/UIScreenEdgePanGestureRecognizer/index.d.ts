import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A continuous gesture recognizer that interprets panning gestures that start near an edge of the screen.
 */
export class UIScreenEdgePanGestureRecognizer extends UIKit.UIPanGestureRecognizer{
    /**
     * The acceptable starting edges for the gesture.
     */
    edges: UIKit.UIRectEdge
    /**
     * @paramLabel target
     * @paramLabel action
     */
    constructor(target: any, action: ObjectiveC.Selector);
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}