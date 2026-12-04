import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A set of methods that popover background view subclasses must implement.
 */
export interface UIPopoverBackgroundViewMethods<UIPopoverBackgroundViewMethods>{
    /**
     * The width of the arrow triangle at its base.
     */
    /**
     * The insets for the content portion of the popover. 
     */
    /**
     * The height of the arrow (measured in points) from its base to its tip. 
     */
}

export namespace UIPopoverBackgroundViewMethods{
    export function arrowBase<UIPopoverBackgroundViewMethods>(): CoreGraphics.CGFloat;
    export function contentViewInsets<UIPopoverBackgroundViewMethods>(): UIKit.UIEdgeInsets;
    export function arrowHeight<UIPopoverBackgroundViewMethods>(): CoreGraphics.CGFloat;
}