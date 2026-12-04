import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace GraphicsContext{
    export class BlendMode{
        rawValue: Swift.Int32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int32);
        static normal: SwiftUI.GraphicsContext.BlendMode
        static multiply: SwiftUI.GraphicsContext.BlendMode
        static screen: SwiftUI.GraphicsContext.BlendMode
        static overlay: SwiftUI.GraphicsContext.BlendMode
        static darken: SwiftUI.GraphicsContext.BlendMode
        static lighten: SwiftUI.GraphicsContext.BlendMode
        static colorDodge: SwiftUI.GraphicsContext.BlendMode
        static colorBurn: SwiftUI.GraphicsContext.BlendMode
        static softLight: SwiftUI.GraphicsContext.BlendMode
        static hardLight: SwiftUI.GraphicsContext.BlendMode
        static difference: SwiftUI.GraphicsContext.BlendMode
        static exclusion: SwiftUI.GraphicsContext.BlendMode
        static hue: SwiftUI.GraphicsContext.BlendMode
        static saturation: SwiftUI.GraphicsContext.BlendMode
        static color: SwiftUI.GraphicsContext.BlendMode
        static luminosity: SwiftUI.GraphicsContext.BlendMode
        static clear: SwiftUI.GraphicsContext.BlendMode
        static copy: SwiftUI.GraphicsContext.BlendMode
        static sourceIn: SwiftUI.GraphicsContext.BlendMode
        static sourceOut: SwiftUI.GraphicsContext.BlendMode
        static sourceAtop: SwiftUI.GraphicsContext.BlendMode
        static destinationOver: SwiftUI.GraphicsContext.BlendMode
        static destinationIn: SwiftUI.GraphicsContext.BlendMode
        static destinationOut: SwiftUI.GraphicsContext.BlendMode
        static destinationAtop: SwiftUI.GraphicsContext.BlendMode
        static xor: SwiftUI.GraphicsContext.BlendMode
        static plusDarker: SwiftUI.GraphicsContext.BlendMode
        static plusLighter: SwiftUI.GraphicsContext.BlendMode
    }
}