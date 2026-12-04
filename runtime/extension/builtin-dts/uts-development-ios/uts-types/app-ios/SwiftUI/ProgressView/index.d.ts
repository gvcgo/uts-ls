import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that shows the progress towards completion of a task.
 */
export class ProgressView<Label, CurrentValueLabel>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel timerInterval
     * @paramLabel countsDown
     * @paramLabel label
     * @paramLabel currentValueLabel
     */
    constructor<Label, CurrentValueLabel>(timerInterval: Swift.ClosedRange<Foundation.Date>, countsDown: Swift.Bool, label: (param0: void)=> Label, currentValueLabel: (param0: void)=> CurrentValueLabel);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel timerInterval
     * @paramLabel countsDown
     * @paramLabel label
     */
    constructor<Label, CurrentValueLabel = SwiftUI.DefaultDateProgressLabel>(timerInterval: Swift.ClosedRange<Foundation.Date>, countsDown: Swift.Bool, label: (param0: void)=> Label);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel timerInterval
     * @paramLabel countsDown
     */
    constructor<Label = SwiftUI.EmptyView, CurrentValueLabel = SwiftUI.DefaultDateProgressLabel>(timerInterval: Swift.ClosedRange<Foundation.Date>, countsDown: Swift.Bool);
    /**
     * Creates a progress view based on a style configuration.
     */
    constructor<Label = SwiftUI.EmptyView, CurrentValueLabel = SwiftUI.EmptyView>();
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel label
     */
    constructor<Label, CurrentValueLabel = SwiftUI.EmptyView>(label: (param0: void)=> Label);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.Text, CurrentValueLabel = SwiftUI.EmptyView>(param1: SwiftUI.LocalizedStringKey);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.Text, CurrentValueLabel = SwiftUI.EmptyView, S>(param1: S);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel value
     * @paramLabel total
     */
    constructor<Label = SwiftUI.EmptyView, CurrentValueLabel = SwiftUI.EmptyView, V>(value: V, total: V);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel value
     * @paramLabel total
     * @paramLabel label
     */
    constructor<Label, CurrentValueLabel = SwiftUI.EmptyView, V>(value: V, total: V, label: (param0: void)=> Label);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel value
     * @paramLabel total
     * @paramLabel label
     * @paramLabel currentValueLabel
     */
    constructor<Label, CurrentValueLabel, V>(value: V, total: V, label: (param0: void)=> Label, currentValueLabel: (param0: void)=> CurrentValueLabel);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel total
     */
    constructor<Label = SwiftUI.Text, CurrentValueLabel = SwiftUI.EmptyView, V>(param1: SwiftUI.LocalizedStringKey, value: V, total: V);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel total
     */
    constructor<Label = SwiftUI.Text, CurrentValueLabel = SwiftUI.EmptyView, S, V>(param1: S, value: V, total: V);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.EmptyView, CurrentValueLabel = SwiftUI.EmptyView>(param1: Foundation.Progress);
    /**
     * Creates a progress view based on a style configuration.
     * @paramLabel _
     */
    constructor<Label = SwiftUI.ProgressViewStyleConfiguration.Label, CurrentValueLabel = SwiftUI.ProgressViewStyleConfiguration.CurrentValueLabel>(param1: SwiftUI.ProgressViewStyleConfiguration);
}