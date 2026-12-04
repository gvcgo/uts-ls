import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that shows a value within a range.
 */
export class Gauge<Label, CurrentValueLabel, BoundsLabel, MarkedValueLabels>{
    /**
     * Creates a gauge representing a value within a range.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     */
    constructor<Label, CurrentValueLabel = SwiftUI.EmptyView, BoundsLabel = SwiftUI.EmptyView, MarkedValueLabels = SwiftUI.EmptyView, V>(value: V, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label);
    /**
     * Creates a gauge representing a value within a range.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     * @paramLabel currentValueLabel
     */
    constructor<Label, CurrentValueLabel, BoundsLabel = SwiftUI.EmptyView, MarkedValueLabels = SwiftUI.EmptyView, V>(value: V, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label, currentValueLabel: (param0: void)=> CurrentValueLabel);
    /**
     * Creates a gauge representing a value within a range.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     * @paramLabel currentValueLabel
     * @paramLabel minimumValueLabel
     * @paramLabel maximumValueLabel
     */
    constructor<Label, CurrentValueLabel, BoundsLabel, MarkedValueLabels = SwiftUI.EmptyView, V>(value: V, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label, currentValueLabel: (param0: void)=> CurrentValueLabel, minimumValueLabel: (param0: void)=> BoundsLabel, maximumValueLabel: (param0: void)=> BoundsLabel);
    /**
     * Creates a gauge representing a value within a range.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     * @paramLabel currentValueLabel
     * @paramLabel markedValueLabels
     */
    constructor<Label, CurrentValueLabel, BoundsLabel = SwiftUI.EmptyView, MarkedValueLabels, V>(value: V, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label, currentValueLabel: (param0: void)=> CurrentValueLabel, markedValueLabels: (param0: void)=> MarkedValueLabels);
    /**
     * Creates a gauge representing a value within a range.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     * @paramLabel currentValueLabel
     * @paramLabel minimumValueLabel
     * @paramLabel maximumValueLabel
     * @paramLabel markedValueLabels
     */
    constructor<Label, CurrentValueLabel, BoundsLabel, MarkedValueLabels, V>(value: V, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label, currentValueLabel: (param0: void)=> CurrentValueLabel, minimumValueLabel: (param0: void)=> BoundsLabel, maximumValueLabel: (param0: void)=> BoundsLabel, markedValueLabels: (param0: void)=> MarkedValueLabels);
    /**
     * The content and behavior of the view.
     */
    body: some
}