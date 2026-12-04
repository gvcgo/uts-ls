export * from "./Value"

import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class SpatialTapGesture{
    count: Swift.Int
    coordinateSpace: SwiftUI.CoordinateSpace
    /**
     * @paramLabel count
     * @paramLabel coordinateSpace
     */
    constructor(count: Swift.Int, coordinateSpace: SwiftUI.CoordinateSpace);
}