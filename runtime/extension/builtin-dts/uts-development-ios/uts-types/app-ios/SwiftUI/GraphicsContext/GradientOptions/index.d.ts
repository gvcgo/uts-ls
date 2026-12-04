import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace GraphicsContext{
    export class GradientOptions{
        rawValue: Swift.UInt32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static repeat: SwiftUI.GraphicsContext.GradientOptions
        static mirror: SwiftUI.GraphicsContext.GradientOptions
        static linearColor: SwiftUI.GraphicsContext.GradientOptions
    }
}