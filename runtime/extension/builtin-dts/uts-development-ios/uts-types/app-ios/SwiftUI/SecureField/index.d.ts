import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control into which the user securely enters private text.
 */
export class SecureField<Label>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates an instance.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text);
    /**
     * Creates an instance.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text);
    /**
     * Creates an instance.
     * @paramLabel text
     * @paramLabel prompt
     * @paramLabel label
     */
    constructor<Label>(text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Creates an instance.
     * @paramLabel _
     * @paramLabel text
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>);
    /**
     * Creates an instance.
     * @paramLabel _
     * @paramLabel text
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>);
    /**
     * Creates an instance.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, onCommit: (param0: void)=> void);
    /**
     * Creates an instance.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, onCommit: (param0: void)=> void);
}