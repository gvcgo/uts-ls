import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace GraphicsContext{
    export class ShadowOptions{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.UInt32
        /**
         * Creates a new option set from the given raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        /**
         * An option that causes the filter to draw the shadow above the
 
object, rather than below it.
         */
        static shadowAbove: SwiftUI.GraphicsContext.ShadowOptions
        /**
         * An option that causes the filter to draw only the shadow, and
 
omit the source object.
         */
        static shadowOnly: SwiftUI.GraphicsContext.ShadowOptions
        /**
         * An option that causes the filter to invert the alpha of the shadow.
         */
        static invertsAlpha: SwiftUI.GraphicsContext.ShadowOptions
        /**
         * An option that causes the filter to composite the object and its
 
shadow separately in the current layer.
         */
        static disablesGroup: SwiftUI.GraphicsContext.ShadowOptions
    }
}