import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class DisclosureGroup<Label, Content>{
    /**
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, Content>(content: (param0: void)=> Content, label: (param0: void)=> Label);
    /**
     * @paramLabel isExpanded
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, Content>(isExpanded: SwiftUI.Binding<Swift.Bool>, content: (param0: void)=> Content, label: (param0: void)=> Label);
    body: some
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel isExpanded
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content>(param1: SwiftUI.LocalizedStringKey, isExpanded: SwiftUI.Binding<Swift.Bool>, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content, S>(param1: S, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel isExpanded
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content, S>(param1: S, isExpanded: SwiftUI.Binding<Swift.Bool>, content: (param0: void)=> Content);
}