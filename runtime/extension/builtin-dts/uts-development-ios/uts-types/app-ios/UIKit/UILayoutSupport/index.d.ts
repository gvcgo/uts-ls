import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A set of methods that provide layout support and access to layout anchors.
 */
export interface UILayoutSupport<UILayoutSupport> extends NSObjectProtocol{
    /**
     * Provides the length, in points, of the portion of a view controller’s view that is overlaid by translucent or transparent UIKit bars.
     */
    length: CoreGraphics.CGFloat
    /**
     * A layout anchor representing the guide’s top edge.
     */
    topAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the guide’s bottom edge.
     */
    bottomAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the guide’s height.
     */
    heightAnchor: UIKit.NSLayoutDimension
}