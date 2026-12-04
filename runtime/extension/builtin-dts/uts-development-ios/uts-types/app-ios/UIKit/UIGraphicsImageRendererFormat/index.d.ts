export * from "./Range"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A set of drawing attributes that represents the configuration of an image renderer context.
 */
export class UIGraphicsImageRendererFormat extends UIKit.UIGraphicsRendererFormat{
    /**
     * The display scale of the image renderer context.
     */
    scale: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the underlying Core Graphics context has an alpha channel.
     */
    opaque: Swift.Bool
    /**
     * A Boolean value that specifies whether the bitmap context uses extended color.
     */
    prefersExtendedRange: Swift.Bool
    /**
     * The preferred color range of the image renderer context.
     */
    preferredRange: UIKit.UIGraphicsImageRendererFormat.Range
    /**
     * Creates the most suitable format for rendering on a device with the specified traits. 
     * @paramLabel for
     */
    constructor(_for: UIKit.UITraitCollection);
    /**
     * Creates the most suitable format for rendering on a device with the specified traits. 
     */
    constructor();
}