export * from "./Value"

import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export class DragGesture{
    minimumDistance: CoreGraphics.CGFloat
    coordinateSpace: SwiftUI.CoordinateSpace
    /**
     * @paramLabel minimumDistance
     * @paramLabel coordinateSpace
     */
    constructor(minimumDistance: CoreGraphics.CGFloat, coordinateSpace: SwiftUI.CoordinateSpace);
}