import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control that toggles between on and off states.
 */
export class Toggle<Label>{
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel isOn
     * @paramLabel label
     */
    constructor<Label>(isOn: SwiftUI.Binding<Swift.Bool>, label: (param0: void)=> Label);
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel sources
     * @paramLabel isOn
     * @paramLabel label
     */
    constructor<Label, C>(sources: C, isOn: Swift.KeyPath<C.Element, SwiftUI.Binding>, label: (param0: void)=> Label);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.ToggleStyleConfiguration.Label>(param1: SwiftUI.ToggleStyleConfiguration);
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel _
     * @paramLabel isOn
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, isOn: SwiftUI.Binding<Swift.Bool>);
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel _
     * @paramLabel isOn
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, isOn: SwiftUI.Binding<Swift.Bool>);
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel _
     * @paramLabel sources
     * @paramLabel isOn
     */
    constructor<Label = SwiftUI.Text, C>(param1: SwiftUI.LocalizedStringKey, sources: C, isOn: Swift.KeyPath<C.Element, SwiftUI.Binding>);
    /**
     * Creates a toggle based on a toggle style configuration.
     * @paramLabel _
     * @paramLabel sources
     * @paramLabel isOn
     */
    constructor<Label = SwiftUI.Text, S, C>(param1: S, sources: C, isOn: Swift.KeyPath<C.Element, SwiftUI.Binding>);
}