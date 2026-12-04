export * from "./Localization"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class KeyboardShortcut{
    static defaultAction: SwiftUI.KeyboardShortcut
    static cancelAction: SwiftUI.KeyboardShortcut
    key: SwiftUI.KeyEquivalent
    modifiers: SwiftUI.EventModifiers
    localization: SwiftUI.KeyboardShortcut.Localization
    /**
     * @paramLabel _
     * @paramLabel modifiers
     */
    constructor(param1: SwiftUI.KeyEquivalent, modifiers: SwiftUI.EventModifiers);
    /**
     * @paramLabel _
     * @paramLabel modifiers
     * @paramLabel localization
     */
    constructor(param1: SwiftUI.KeyEquivalent, modifiers: SwiftUI.EventModifiers, localization: SwiftUI.KeyboardShortcut.Localization);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}