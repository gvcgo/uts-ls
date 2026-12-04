import * as UIKit from 'UIKit';

/**
 * A set of methods that define the orientation of text for an object.
 */
export interface NSTextLayoutOrientationProvider<NSTextLayoutOrientationProvider>{
    /**
     * The default layout orientation.
     */
    layoutOrientation: UIKit.NSLayoutManager.TextLayoutOrientation
}