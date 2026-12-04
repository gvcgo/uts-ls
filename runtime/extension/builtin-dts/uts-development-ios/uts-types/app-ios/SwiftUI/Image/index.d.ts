export * from "./ResizingMode"
export * from "./Interpolation"
export * from "./Scale"
export * from "./TemplateRenderingMode"
export * from "./Orientation"

import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * A view that displays an image.
 */
export class Image{
    /**
     * The representation used to import and export the item.
     */
    static transferRepresentation: some
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel _
     * @paramLabel bundle
     */
    constructor(param1: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel _
     * @paramLabel bundle
     * @paramLabel label
     */
    constructor(param1: Swift.String, bundle: Foundation.Bundle, label: SwiftUI.Text);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel decorative
     * @paramLabel bundle
     */
    constructor(decorative: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel systemName
     */
    constructor(systemName: Swift.String);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel systemName
     * @paramLabel variableValue
     */
    constructor(systemName: Swift.String, variableValue: Swift.Double);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel _
     * @paramLabel variableValue
     * @paramLabel bundle
     */
    constructor(param1: Swift.String, variableValue: Swift.Double, bundle: Foundation.Bundle);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel _
     * @paramLabel variableValue
     * @paramLabel bundle
     * @paramLabel label
     */
    constructor(param1: Swift.String, variableValue: Swift.Double, bundle: Foundation.Bundle, label: SwiftUI.Text);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel decorative
     * @paramLabel variableValue
     * @paramLabel bundle
     */
    constructor(decorative: Swift.String, variableValue: Swift.Double, bundle: Foundation.Bundle);
    /**
     * Indicates whether SwiftUI renders an image as-is, or
 
by using a different mode.
     * @paramLabel _
     */
    renderingMode(param1: SwiftUI.Image.TemplateRenderingMode): SwiftUI.Image;
    /**
     * Specifies the current level of quality for rendering an
 
image that requires interpolation.
     * @paramLabel _
     */
    interpolation(param1: SwiftUI.Image.Interpolation): SwiftUI.Image;
    /**
     * Specifies whether SwiftUI applies antialiasing when rendering
 
the image.
     * @paramLabel _
     */
    antialiased(param1: Swift.Bool): SwiftUI.Image;
    /**
     * Sets the rendering mode for symbol images within this view.
     * @paramLabel _
     */
    symbolRenderingMode(param1: SwiftUI.SymbolRenderingMode): SwiftUI.Image;
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel _
     * @paramLabel scale
     * @paramLabel orientation
     * @paramLabel label
     */
    constructor(param1: CoreGraphics.CGImage, scale: CoreGraphics.CGFloat, orientation: SwiftUI.Image.Orientation, label: SwiftUI.Text);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel decorative
     * @paramLabel scale
     * @paramLabel orientation
     */
    constructor(decorative: CoreGraphics.CGImage, scale: CoreGraphics.CGFloat, orientation: SwiftUI.Image.Orientation);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel uiImage
     */
    constructor(uiImage: UIKit.UIImage);
    /**
     * Initializes an image of the given size, with contents provided by a
 
custom rendering closure.
     * @paramLabel size
     * @paramLabel label
     * @paramLabel opaque
     * @paramLabel colorMode
     * @paramLabel renderer
     */
    constructor(size: CoreFoundation.CGSize, label: SwiftUI.Text, opaque: Swift.Bool, colorMode: SwiftUI.ColorRenderingMode, renderer: (param0: (SwiftUI.GraphicsContext))=> void);
    /**
     * Sets the mode by which SwiftUI resizes an image to fit its space.
     * @paramLabel capInsets
     * @paramLabel resizingMode
     */
    resizable(capInsets: SwiftUI.EdgeInsets, resizingMode: SwiftUI.Image.ResizingMode): SwiftUI.Image;
}