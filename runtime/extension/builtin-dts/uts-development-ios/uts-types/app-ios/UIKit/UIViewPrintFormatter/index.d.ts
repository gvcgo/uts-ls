import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that lays out the drawn content of a view for printing.
 */
export class UIViewPrintFormatter extends UIKit.UIPrintFormatter{
    /**
     * The view from which the view print formatter was derived.
     */
    view: UIKit.UIView
    constructor();
}