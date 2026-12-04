import * as Foundation from 'Foundation';
import * as F from 'F';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class LabeledContent<Label, Content>{
    /**
     * @paramLabel content
     * @paramLabel label
     */
    constructor<Label, Content>(content: (param0: void)=> Content, label: (param0: void)=> Label);
    body: some
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Label = SwiftUI.Text, Content, S>(param1: S, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<Label = SwiftUI.Text, Content = SwiftUI.Text, S>(param1: SwiftUI.LocalizedStringKey, value: S);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<Label = SwiftUI.Text, Content = SwiftUI.Text, S1, S2>(param1: S1, value: S2);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel format
     */
    constructor<Label = SwiftUI.Text, Content = SwiftUI.Text, F, F.FormatInput>(param1: SwiftUI.LocalizedStringKey, value: F.FormatInput, format: F);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel format
     */
    constructor<Label = SwiftUI.Text, Content = SwiftUI.Text, S, F, F.FormatInput>(param1: S, value: F.FormatInput, format: F);
    /**
     * @paramLabel _
     */
    constructor<Label = SwiftUI.LabeledContentStyleConfiguration.Label, Content = SwiftUI.LabeledContentStyleConfiguration.Content>(param1: SwiftUI.LabeledContentStyleConfiguration);
}