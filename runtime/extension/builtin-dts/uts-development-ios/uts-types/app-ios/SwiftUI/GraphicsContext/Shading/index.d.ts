import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export namespace GraphicsContext{
    export class Shading{
        static backdrop: SwiftUI.GraphicsContext.Shading
        static foreground: SwiftUI.GraphicsContext.Shading
        /**
         * @paramLabel _
         */
        static palette(param1: SwiftUI.GraphicsContext.Shading[]): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         */
        static color(param1: SwiftUI.Color): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         * @paramLabel red
         * @paramLabel green
         * @paramLabel blue
         * @paramLabel opacity
         */
        static color(param1: SwiftUI.Color.RGBColorSpace, red: Swift.Double, green: Swift.Double, blue: Swift.Double, opacity: Swift.Double): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         * @paramLabel white
         * @paramLabel opacity
         */
        static color(param1: SwiftUI.Color.RGBColorSpace, white: Swift.Double, opacity: Swift.Double): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         */
        static style<S>(param1: S): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         * @paramLabel startPoint
         * @paramLabel endPoint
         * @paramLabel options
         */
        static linearGradient(param1: SwiftUI.Gradient, startPoint: CoreFoundation.CGPoint, endPoint: CoreFoundation.CGPoint, options: SwiftUI.GraphicsContext.GradientOptions): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         * @paramLabel center
         * @paramLabel startRadius
         * @paramLabel endRadius
         * @paramLabel options
         */
        static radialGradient(param1: SwiftUI.Gradient, center: CoreFoundation.CGPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat, options: SwiftUI.GraphicsContext.GradientOptions): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         * @paramLabel center
         * @paramLabel angle
         * @paramLabel options
         */
        static conicGradient(param1: SwiftUI.Gradient, center: CoreFoundation.CGPoint, angle: SwiftUI.Angle, options: SwiftUI.GraphicsContext.GradientOptions): SwiftUI.GraphicsContext.Shading;
        /**
         * @paramLabel _
         * @paramLabel origin
         * @paramLabel sourceRect
         * @paramLabel scale
         */
        static tiledImage(param1: SwiftUI.Image, origin: CoreFoundation.CGPoint, sourceRect: CoreFoundation.CGRect, scale: CoreGraphics.CGFloat): SwiftUI.GraphicsContext.Shading;
    }
}