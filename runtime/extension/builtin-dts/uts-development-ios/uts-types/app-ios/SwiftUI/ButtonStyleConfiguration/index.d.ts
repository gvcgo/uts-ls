export * from "./Label"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The properties of a button.
 */
export class ButtonStyleConfiguration{
    /**
     * An optional semantic role that describes the button’s purpose.
     */
    role: SwiftUI.ButtonRole
    /**
     * A view that describes the effect of pressing the button.
     */
    label: SwiftUI.ButtonStyleConfiguration.Label
    /**
     * A Boolean that indicates whether the user is currently pressing the
 
button.
     */
    isPressed: Swift.Bool
}