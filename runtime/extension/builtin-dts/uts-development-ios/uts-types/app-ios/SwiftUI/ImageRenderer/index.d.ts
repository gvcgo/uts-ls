import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as Combine from 'Combine';

/**
 * An object that creates images from SwiftUI views.
 */
export class ImageRenderer<Content>{
    /**
     * A publisher that informs subscribers of changes to the image.
     */
    objectWillChange: Combine.PassthroughSubject<void, Swift.Never>
    /**
     * The root view rendered by this image renderer.
     */
    content: Content
    /**
     * The size proposed to the root view.
     */
    proposedSize: SwiftUI.ProposedViewSize
    /**
     * The scale at which to render the image.
     */
    scale: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the alpha channel of the image is
 
fully opaque.
     */
    isOpaque: Swift.Bool
    /**
     * The working color space and storage format of the image.
     */
    colorMode: SwiftUI.ColorRenderingMode
    /**
     * Creates a renderer object with a source content view.
     * @paramLabel content
     */
    constructor<Content>(content: Content);
    /**
     * The current contents of the view, rasterized as a Core Graphics image.
     */
    cgImage: CoreGraphics.CGImage
    /**
     * The current contents of the view, rasterized as a UIKit image.
     */
    uiImage: UIKit.UIImage
    /**
     * Draws the renderer’s current contents to an arbitrary Core Graphics
 
context.
     * @paramLabel rasterizationScale
     * @paramLabel renderer
     */
    render<Content>(rasterizationScale: CoreGraphics.CGFloat, renderer: (param0: [CoreFoundation.CGSize, (param0: (CoreGraphics.CGContext))=> void])=> void): void;
}