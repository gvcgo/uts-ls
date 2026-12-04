import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The orientation of the interface from the user’s perspective.
 */
export class InterfaceOrientation{
    /**
     * A collection of all values of this type.
     */
    static allCases: SwiftUI.InterfaceOrientation[]
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.String
    /**
     * The device is in portrait mode, with the top of the device on top.
     */
    static portrait: SwiftUI.InterfaceOrientation
    /**
     * The device is in portrait mode, but is upside down.
     */
    static portraitUpsideDown: SwiftUI.InterfaceOrientation
    /**
     * The device is in landscape mode, with the top of the device on the left.
     */
    static landscapeLeft: SwiftUI.InterfaceOrientation
    /**
     * The device is in landscape mode, with the top of the device on the right.
     */
    static landscapeRight: SwiftUI.InterfaceOrientation
}