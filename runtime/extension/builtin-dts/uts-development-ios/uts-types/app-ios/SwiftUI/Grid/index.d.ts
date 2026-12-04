import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class Grid<Content>{
    /**
     * @paramLabel alignment
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     * @paramLabel content
     */
    constructor<Content>(alignment: SwiftUI.Alignment, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat, content: (param0: void)=> Content);
}