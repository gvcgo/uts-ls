import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export namespace GraphicsContext{
    export class Filter{
        /**
         * @paramLabel _
         */
        static projectionTransform(param1: SwiftUI.ProjectionTransform): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel color
         * @paramLabel radius
         * @paramLabel x
         * @paramLabel y
         * @paramLabel blendMode
         * @paramLabel options
         */
        static shadow(color: SwiftUI.Color, radius: CoreGraphics.CGFloat, x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, blendMode: SwiftUI.GraphicsContext.BlendMode, options: SwiftUI.GraphicsContext.ShadowOptions): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static colorMultiply(param1: SwiftUI.Color): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static colorMatrix(param1: SwiftUI.ColorMatrix): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static hueRotation(param1: SwiftUI.Angle): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static saturation(param1: Swift.Double): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static brightness(param1: Swift.Double): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static contrast(param1: Swift.Double): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static colorInvert(param1: Swift.Double): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel _
         */
        static grayscale(param1: Swift.Double): SwiftUI.GraphicsContext.Filter;
        static luminanceToAlpha: SwiftUI.GraphicsContext.Filter
        /**
         * @paramLabel radius
         * @paramLabel options
         */
        static blur(radius: CoreGraphics.CGFloat, options: SwiftUI.GraphicsContext.BlurOptions): SwiftUI.GraphicsContext.Filter;
        /**
         * @paramLabel min
         * @paramLabel max
         * @paramLabel color
         */
        static alphaThreshold(min: Swift.Double, max: Swift.Double, color: SwiftUI.Color): SwiftUI.GraphicsContext.Filter;
    }
}