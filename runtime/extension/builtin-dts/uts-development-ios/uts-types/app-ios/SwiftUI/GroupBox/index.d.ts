import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A stylized view, with an optional label, that visually collects a logical
 
grouping of content.
 */
export class GroupBox<Label, Content>{
    /**
     * Creates a group box based on a style configuration.
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, Content>(content: (param0: void)=> Content, label: (param0: void)=> Label);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a group box based on a style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.GroupBoxStyleConfiguration.Label, Content = SwiftUI.GroupBoxStyleConfiguration.Content>(param1: SwiftUI.GroupBoxStyleConfiguration);
    /**
     * Creates a group box based on a style configuration.
     * @paramLabel content
     */
    constructor<Label = SwiftUI.EmptyView, Content>(content: (param0: void)=> Content);
    /**
     * Creates a group box based on a style configuration.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * Creates a group box based on a style configuration.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content, S>(param1: S, content: (param0: void)=> Content);
    /**
     * Creates a group box based on a style configuration.
     * @paramLabel label
     * @paramLabel content
     */
    constructor<Label, Content>(label: Label, content: (param0: void)=> Content);
}