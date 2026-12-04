export * from "./ResolvedSymbol"
export * from "./ResolvedText"
export * from "./ResolvedImage"
export * from "./GradientOptions"
export * from "./Shading"
export * from "./FilterOptions"
export * from "./BlurOptions"
export * from "./ShadowOptions"
export * from "./Filter"
export * from "./ClipOptions"
export * from "./BlendMode"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class GraphicsContext{
    opacity: Swift.Double
    blendMode: SwiftUI.GraphicsContext.BlendMode
    /**
     * The environment associated with the graphics context.
     */
    environment: SwiftUI.EnvironmentValues
    /**
     * The current transform matrix, defining user space coordinates.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * Scales subsequent drawing operations by an amount in each dimension.
     * @paramLabel x
     * @paramLabel y
     */
    scaleBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): void;
    /**
     * Moves subsequent drawing operations by an amount in each dimension.
     * @paramLabel x
     * @paramLabel y
     */
    translateBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): void;
    /**
     * Rotates subsequent drawing operations by an angle.
     * @paramLabel by
     */
    rotate(by: SwiftUI.Angle): void;
    /**
     * Appends the given transform to the context’s existing transform.
     * @paramLabel _
     */
    concatenate(param1: CoreFoundation.CGAffineTransform): void;
    clipBoundingRect: CoreFoundation.CGRect
    /**
     * @paramLabel to
     * @paramLabel style
     * @paramLabel options
     */
    clip(to: SwiftUI.Path, style: SwiftUI.FillStyle, options: SwiftUI.GraphicsContext.ClipOptions): void;
    /**
     * @paramLabel opacity
     * @paramLabel options
     * @paramLabel content
     */
    clipToLayer(opacity: Swift.Double, options: SwiftUI.GraphicsContext.ClipOptions, content: (param0: (SwiftUI.GraphicsContext))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel options
     */
    addFilter(param1: SwiftUI.GraphicsContext.Filter, options: SwiftUI.GraphicsContext.FilterOptions): void;
    /**
     * @paramLabel _
     */
    resolve(param1: SwiftUI.GraphicsContext.Shading): SwiftUI.GraphicsContext.Shading;
    /**
     * @paramLabel content
     */
    drawLayer(content: (param0: (SwiftUI.GraphicsContext))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel style
     */
    fill(param1: SwiftUI.Path, _with: SwiftUI.GraphicsContext.Shading, style: SwiftUI.FillStyle): void;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel style
     */
    stroke(param1: SwiftUI.Path, _with: SwiftUI.GraphicsContext.Shading, style: SwiftUI.StrokeStyle): void;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel lineWidth
     */
    stroke(param1: SwiftUI.Path, _with: SwiftUI.GraphicsContext.Shading, lineWidth: CoreGraphics.CGFloat): void;
    /**
     * @paramLabel _
     */
    resolve(param1: SwiftUI.Image): SwiftUI.GraphicsContext.ResolvedImage;
    /**
     * @paramLabel _
     * @paramLabel in
     * @paramLabel style
     */
    draw(param1: SwiftUI.GraphicsContext.ResolvedImage, _in: CoreFoundation.CGRect, style: SwiftUI.FillStyle): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel anchor
     */
    draw(param1: SwiftUI.GraphicsContext.ResolvedImage, at: CoreFoundation.CGPoint, anchor: SwiftUI.UnitPoint): void;
    /**
     * @paramLabel _
     * @paramLabel in
     * @paramLabel style
     */
    draw(param1: SwiftUI.Image, _in: CoreFoundation.CGRect, style: SwiftUI.FillStyle): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel anchor
     */
    draw(param1: SwiftUI.Image, at: CoreFoundation.CGPoint, anchor: SwiftUI.UnitPoint): void;
    /**
     * @paramLabel _
     */
    resolve(param1: SwiftUI.Text): SwiftUI.GraphicsContext.ResolvedText;
    /**
     * @paramLabel _
     * @paramLabel in
     */
    draw(param1: SwiftUI.GraphicsContext.ResolvedText, _in: CoreFoundation.CGRect): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel anchor
     */
    draw(param1: SwiftUI.GraphicsContext.ResolvedText, at: CoreFoundation.CGPoint, anchor: SwiftUI.UnitPoint): void;
    /**
     * @paramLabel _
     * @paramLabel in
     */
    draw(param1: SwiftUI.Text, _in: CoreFoundation.CGRect): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel anchor
     */
    draw(param1: SwiftUI.Text, at: CoreFoundation.CGPoint, anchor: SwiftUI.UnitPoint): void;
    /**
     * @paramLabel id
     */
    resolveSymbol<ID>(id: ID): SwiftUI.GraphicsContext.ResolvedSymbol;
    /**
     * @paramLabel _
     * @paramLabel in
     */
    draw(param1: SwiftUI.GraphicsContext.ResolvedSymbol, _in: CoreFoundation.CGRect): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel anchor
     */
    draw(param1: SwiftUI.GraphicsContext.ResolvedSymbol, at: CoreFoundation.CGPoint, anchor: SwiftUI.UnitPoint): void;
    /**
     * Provides a Core Graphics context that you can use as a proxy to draw
 
into this context.
     * @paramLabel content
     */
    withCGContext(content: (param0: (CoreGraphics.CGContext))=> void): void;
}