import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export namespace GraphicsContext{
    export class ResolvedText{
        shading: SwiftUI.GraphicsContext.Shading
        /**
         * @paramLabel in
         */
        measure(_in: CoreFoundation.CGSize): CoreFoundation.CGSize;
        /**
         * @paramLabel in
         */
        firstBaseline(_in: CoreFoundation.CGSize): CoreGraphics.CGFloat;
        /**
         * @paramLabel in
         */
        lastBaseline(_in: CoreFoundation.CGSize): CoreGraphics.CGFloat;
    }
}