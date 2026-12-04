import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class GestureMask{
    rawValue: Swift.UInt32
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    static none: SwiftUI.GestureMask
    static gesture: SwiftUI.GestureMask
    static subviews: SwiftUI.GestureMask
    static all: SwiftUI.GestureMask
}