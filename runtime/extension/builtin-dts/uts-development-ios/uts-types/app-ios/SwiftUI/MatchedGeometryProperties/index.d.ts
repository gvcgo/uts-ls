import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class MatchedGeometryProperties{
    rawValue: Swift.UInt32
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    static position: SwiftUI.MatchedGeometryProperties
    static size: SwiftUI.MatchedGeometryProperties
    static frame: SwiftUI.MatchedGeometryProperties
}