import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export interface CustomPresentationDetent{
    /**
     * @paramLabel in
     */
}

export namespace CustomPresentationDetent{
    export function height<CustomPresentationDetent>(_in: SwiftUI.PresentationDetent.Context): CoreGraphics.CGFloat;
}