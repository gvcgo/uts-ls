import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A value that describes the purpose of a button.
 */
export class ButtonRole{
    /**
     * A role that indicates a destructive button.
     */
    static destructive: SwiftUI.ButtonRole
    /**
     * A role that indicates a button that cancels an operation.
     */
    static cancel: SwiftUI.ButtonRole
}