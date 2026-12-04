import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control for selecting from a set of mutually exclusive values.
 */
export class Picker<Label, SelectionValue, Content>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel sources
     * @paramLabel selection
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, SelectionValue, Content, C>(sources: C, selection: Swift.KeyPath<C.Element, SwiftUI.Binding>, content: (param0: void)=> Content, label: (param0: void)=> Label);
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel selection
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, SelectionValue, Content>(selection: SwiftUI.Binding<SelectionValue>, content: (param0: void)=> Content, label: (param0: void)=> Label);
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, SelectionValue, Content>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<SelectionValue>, content: (param0: void)=> Content);
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel _
     * @paramLabel sources
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, SelectionValue, Content, C>(param1: SwiftUI.LocalizedStringKey, sources: C, selection: Swift.KeyPath<C.Element, SwiftUI.Binding>, content: (param0: void)=> Content);
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, SelectionValue, Content, S>(param1: S, selection: SwiftUI.Binding<SelectionValue>, content: (param0: void)=> Content);
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel _
     * @paramLabel sources
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, SelectionValue, Content, C, S>(param1: S, sources: C, selection: Swift.KeyPath<C.Element, SwiftUI.Binding>, content: (param0: void)=> Content);
    /**
     * Creates a picker that displays a custom label.
     * @paramLabel selection
     * @paramLabel label
     * @paramLabel content
     */
    constructor<Label, SelectionValue, Content>(selection: SwiftUI.Binding<SelectionValue>, label: Label, content: (param0: void)=> Content);
}