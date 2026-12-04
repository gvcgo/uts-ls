import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The structure that defines the kinds of available accessibility actions.
 */
export class AccessibilityActionKind{
    /**
     * The value that represents the default accessibility action.
     */
    static default: SwiftUI.AccessibilityActionKind
    /**
     * The value that represents an action that cancels a pending accessibility action.
     */
    static escape: SwiftUI.AccessibilityActionKind
    static magicTap: SwiftUI.AccessibilityActionKind
    /**
     * @paramLabel named
     */
    constructor(named: SwiftUI.Text);
}