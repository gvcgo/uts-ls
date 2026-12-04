import * as CoreGraphics from 'CoreGraphics';

/**
 * The interface for a layout guide that supports a particular aspect ratio.
 */
export interface UILayoutGuideAspectFitting<UILayoutGuideAspectFitting> extends NSObjectProtocol{
    /**
     * The content’s aspect ratio.
     */
    aspectRatio: CoreGraphics.CGFloat
}