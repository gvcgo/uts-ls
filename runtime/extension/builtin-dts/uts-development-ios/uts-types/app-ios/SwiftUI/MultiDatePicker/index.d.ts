import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control for picking multiple dates.
 */
export class MultiDatePicker<Label>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel selection
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Swift.Set>, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Swift.Set>, _in: Swift.Range<Foundation.Date>, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Swift.Set>, _in: Swift.PartialRangeFrom<Foundation.Date>, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Swift.Set>, _in: Swift.PartialRangeUpTo<Foundation.Date>, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Swift.Set>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Swift.Set>, _in: Swift.Range<Foundation.Date>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Swift.Set>, _in: Swift.PartialRangeFrom<Foundation.Date>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Swift.Set>, _in: Swift.PartialRangeUpTo<Foundation.Date>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Swift.Set>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Swift.Set>, _in: Swift.Range<Foundation.Date>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Swift.Set>, _in: Swift.PartialRangeFrom<Foundation.Date>);
    /**
     * Creates an instance that selects multiple dates before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Swift.Set>, _in: Swift.PartialRangeUpTo<Foundation.Date>);
}