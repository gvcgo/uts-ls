import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export interface AlignmentID{
    /**
     * @paramLabel in
     */
}

export namespace AlignmentID{
    export function defaultValue<AlignmentID>(_in: SwiftUI.ViewDimensions): CoreGraphics.CGFloat;
}