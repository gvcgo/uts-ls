import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class KeyEquivalent{
    static upArrow: SwiftUI.KeyEquivalent
    static downArrow: SwiftUI.KeyEquivalent
    static leftArrow: SwiftUI.KeyEquivalent
    static rightArrow: SwiftUI.KeyEquivalent
    static escape: SwiftUI.KeyEquivalent
    static delete: SwiftUI.KeyEquivalent
    static deleteForward: SwiftUI.KeyEquivalent
    static home: SwiftUI.KeyEquivalent
    static end: SwiftUI.KeyEquivalent
    static pageUp: SwiftUI.KeyEquivalent
    static pageDown: SwiftUI.KeyEquivalent
    static clear: SwiftUI.KeyEquivalent
    static tab: SwiftUI.KeyEquivalent
    static space: SwiftUI.KeyEquivalent
    static return: SwiftUI.KeyEquivalent
    character: Swift.Character
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.Character);
    /**
     * @paramLabel extendedGraphemeClusterLiteral
     */
    constructor(extendedGraphemeClusterLiteral: Swift.Character);
}