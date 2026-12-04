import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control for presenting a menu of actions.
 */
export class Menu<Label, Content>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, Content>(content: (param0: void)=> Content, label: (param0: void)=> Label);
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content, S>(param1: S, content: (param0: void)=> Content);
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel content
     * @paramLabel label
     * @paramLabel primaryAction
     */
    constructor<Label, Content>(content: (param0: void)=> Content, label: (param0: void)=> Label, primaryAction: (param0: void)=> void);
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel _
     * @paramLabel content
     * @paramLabel primaryAction
     */
    constructor<Label = SwiftUI.Text, Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content, primaryAction: (param0: void)=> void);
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel _
     * @paramLabel content
     * @paramLabel primaryAction
     */
    constructor<Label = SwiftUI.Text, Content, S>(param1: S, content: (param0: void)=> Content, primaryAction: (param0: void)=> void);
    /**
     * Creates a menu based on a style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.MenuStyleConfiguration.Label, Content = SwiftUI.MenuStyleConfiguration.Content>(param1: SwiftUI.MenuStyleConfiguration);
}