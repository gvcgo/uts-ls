import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class NavigationLink<Label, Destination>{
    /**
     * @paramLabel destination
     * @paramLabel label
     */
    constructor<Label, Destination>(destination: (param0: void)=> Destination, label: (param0: void)=> Label);
    /**
     * @paramLabel isActive
     * @paramLabel destination
     * @paramLabel label
     */
    constructor<Label, Destination>(isActive: SwiftUI.Binding<Swift.Bool>, destination: (param0: void)=> Destination, label: (param0: void)=> Label);
    /**
     * @paramLabel tag
     * @paramLabel selection
     * @paramLabel destination
     * @paramLabel label
     */
    constructor<Label, Destination, V>(tag: V, selection: SwiftUI.Binding, destination: (param0: void)=> Destination, label: (param0: void)=> Label);
    body: some
    /**
     * @paramLabel destination
     * @paramLabel label
     */
    constructor<Label, Destination>(destination: Destination, label: (param0: void)=> Label);
    /**
     * @paramLabel destination
     * @paramLabel isActive
     * @paramLabel label
     */
    constructor<Label, Destination>(destination: Destination, isActive: SwiftUI.Binding<Swift.Bool>, label: (param0: void)=> Label);
    /**
     * @paramLabel destination
     * @paramLabel tag
     * @paramLabel selection
     * @paramLabel label
     */
    constructor<Label, Destination, V>(destination: Destination, tag: V, selection: SwiftUI.Binding, label: (param0: void)=> Label);
    /**
     * @paramLabel value
     * @paramLabel label
     */
    constructor<Label, Destination = Swift.Never, P>(value: P, label: (param0: void)=> Label);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<Label = SwiftUI.Text, Destination = Swift.Never, P>(param1: SwiftUI.LocalizedStringKey, value: P);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<Label = SwiftUI.Text, Destination = Swift.Never, S, P>(param1: S, value: P);
    /**
     * @paramLabel value
     * @paramLabel label
     */
    constructor<Label, Destination = Swift.Never, P>(value: P, label: (param0: void)=> Label);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<Label = SwiftUI.Text, Destination = Swift.Never, P>(param1: SwiftUI.LocalizedStringKey, value: P);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<Label = SwiftUI.Text, Destination = Swift.Never, S, P>(param1: S, value: P);
    /**
     * @paramLabel _
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination>(param1: SwiftUI.LocalizedStringKey, destination: (param0: void)=> Destination);
    /**
     * @paramLabel _
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination, S>(param1: S, destination: (param0: void)=> Destination);
    /**
     * @paramLabel _
     * @paramLabel isActive
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination>(param1: SwiftUI.LocalizedStringKey, isActive: SwiftUI.Binding<Swift.Bool>, destination: (param0: void)=> Destination);
    /**
     * @paramLabel _
     * @paramLabel isActive
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination, S>(param1: S, isActive: SwiftUI.Binding<Swift.Bool>, destination: (param0: void)=> Destination);
    /**
     * @paramLabel _
     * @paramLabel tag
     * @paramLabel selection
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination, V>(param1: SwiftUI.LocalizedStringKey, tag: V, selection: SwiftUI.Binding, destination: (param0: void)=> Destination);
    /**
     * @paramLabel _
     * @paramLabel tag
     * @paramLabel selection
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination, S, V>(param1: S, tag: V, selection: SwiftUI.Binding, destination: (param0: void)=> Destination);
    /**
     * @paramLabel _
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination>(param1: SwiftUI.LocalizedStringKey, destination: Destination);
    /**
     * @paramLabel _
     * @paramLabel destination
     */
    constructor<Label = SwiftUI.Text, Destination, S>(param1: S, destination: Destination);
    /**
     * @paramLabel _
     * @paramLabel destination
     * @paramLabel isActive
     */
    constructor<Label = SwiftUI.Text, Destination>(param1: SwiftUI.LocalizedStringKey, destination: Destination, isActive: SwiftUI.Binding<Swift.Bool>);
    /**
     * @paramLabel _
     * @paramLabel destination
     * @paramLabel isActive
     */
    constructor<Label = SwiftUI.Text, Destination, S>(param1: S, destination: Destination, isActive: SwiftUI.Binding<Swift.Bool>);
    /**
     * @paramLabel _
     * @paramLabel destination
     * @paramLabel tag
     * @paramLabel selection
     */
    constructor<Label = SwiftUI.Text, Destination, V>(param1: SwiftUI.LocalizedStringKey, destination: Destination, tag: V, selection: SwiftUI.Binding);
    /**
     * @paramLabel _
     * @paramLabel destination
     * @paramLabel tag
     * @paramLabel selection
     */
    constructor<Label = SwiftUI.Text, Destination, S, V>(param1: S, destination: Destination, tag: V, selection: SwiftUI.Binding);
    /**
     * @paramLabel _
     */
    isDetailLink<Label, Destination>(param1: Swift.Bool): some;
}