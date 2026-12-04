import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A view type that supports immediate mode drawing.
 */
export class Canvas<Symbols>{
    /**
     * A view that provides child views that you can use in the drawing
 
callback.
     */
    symbols: Symbols
    /**
     * The drawing callback that you use to draw into the canvas.
     */
    renderer: (param0: [SwiftUI.GraphicsContext, CoreFoundation.CGSize])=> void
    /**
     * A Boolean that indicates whether the canvas is fully opaque.
     */
    isOpaque: Swift.Bool
    /**
     * The working color space and storage format of the canvas.
     */
    colorMode: SwiftUI.ColorRenderingMode
    /**
     * A Boolean that indicates whether the canvas can present its contents
 
to its parent view asynchronously.
     */
    rendersAsynchronously: Swift.Bool
    /**
     * Creates and configures a canvas that you supply with renderable
 
child views.
     * @paramLabel opaque
     * @paramLabel colorMode
     * @paramLabel rendersAsynchronously
     * @paramLabel renderer
     * @paramLabel symbols
     */
    constructor<Symbols>(opaque: Swift.Bool, colorMode: SwiftUI.ColorRenderingMode, rendersAsynchronously: Swift.Bool, renderer: (param0: [SwiftUI.GraphicsContext, CoreFoundation.CGSize])=> void, symbols: (param0: void)=> Symbols);
    /**
     * Creates and configures a canvas that you supply with renderable
 
child views.
     * @paramLabel opaque
     * @paramLabel colorMode
     * @paramLabel rendersAsynchronously
     * @paramLabel renderer
     */
    constructor<Symbols = SwiftUI.EmptyView>(opaque: Swift.Bool, colorMode: SwiftUI.ColorRenderingMode, rendersAsynchronously: Swift.Bool, renderer: (param0: [SwiftUI.GraphicsContext, CoreFoundation.CGSize])=> void);
}