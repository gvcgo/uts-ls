import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace GraphicsContext{
    export class BlurOptions{
        rawValue: Swift.UInt32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static opaque: SwiftUI.GraphicsContext.BlurOptions
        static dithersResult: SwiftUI.GraphicsContext.BlurOptions
    }
}