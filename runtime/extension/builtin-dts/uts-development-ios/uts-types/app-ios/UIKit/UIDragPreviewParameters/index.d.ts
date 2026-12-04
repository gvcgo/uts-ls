import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A set of parameters for adjusting the appearance of a drag item preview or a targeted drag item preview.
 */
export class UIDragPreviewParameters extends UIKit.UIPreviewParameters{
    constructor();
    /**
     * @paramLabel textLineRects
     */
    constructor(textLineRects: Foundation.NSValue[]);
}