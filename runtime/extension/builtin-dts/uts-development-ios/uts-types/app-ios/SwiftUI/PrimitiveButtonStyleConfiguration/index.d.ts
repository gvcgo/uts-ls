export * from "./Label"

import * as SwiftUI from 'SwiftUI';

/**
 * The properties of a button.
 */
export class PrimitiveButtonStyleConfiguration{
    /**
     * An optional semantic role describing the button’s purpose.
     */
    role: SwiftUI.ButtonRole
    /**
     * A view that describes the effect of calling the button’s action.
     */
    label: SwiftUI.PrimitiveButtonStyleConfiguration.Label
    /**
     * Performs the button’s action.
     */
    trigger(): void;
}