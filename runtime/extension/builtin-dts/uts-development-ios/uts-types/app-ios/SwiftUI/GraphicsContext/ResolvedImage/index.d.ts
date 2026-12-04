import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

export namespace GraphicsContext{
    export class ResolvedImage{
        size: CoreFoundation.CGSize
        baseline: CoreGraphics.CGFloat
        shading: SwiftUI.GraphicsContext.Shading
    }
}