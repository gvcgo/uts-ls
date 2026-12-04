import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control that initiates an action.
 */
export class Button<Label>{
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel action
     * @paramLabel label
     */
    constructor<Label>(action: (param0: void)=> void, label: (param0: void)=> Label);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel _
     * @paramLabel action
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, action: (param0: void)=> void);
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel _
     * @paramLabel action
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, action: (param0: void)=> void);
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.PrimitiveButtonStyleConfiguration.Label>(param1: SwiftUI.PrimitiveButtonStyleConfiguration);
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel role
     * @paramLabel action
     * @paramLabel label
     */
    constructor<Label>(role: SwiftUI.ButtonRole, action: (param0: void)=> void, label: (param0: void)=> Label);
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel _
     * @paramLabel role
     * @paramLabel action
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, role: SwiftUI.ButtonRole, action: (param0: void)=> void);
    /**
     * Creates a button based on a configuration for a style with a custom
 
appearance and custom interaction behavior.
     * @paramLabel _
     * @paramLabel role
     * @paramLabel action
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, role: SwiftUI.ButtonRole, action: (param0: void)=> void);
}