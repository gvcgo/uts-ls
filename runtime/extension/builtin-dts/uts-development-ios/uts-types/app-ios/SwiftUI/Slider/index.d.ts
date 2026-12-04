import * as V from 'V';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control for selecting a value from a bounded linear range of values.
 */
export class Slider<Label, ValueLabel>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     * @paramLabel minimumValueLabel
     * @paramLabel maximumValueLabel
     * @paramLabel onEditingChanged
     */
    constructor<Label, ValueLabel, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label, minimumValueLabel: (param0: void)=> ValueLabel, maximumValueLabel: (param0: void)=> ValueLabel, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel label
     * @paramLabel minimumValueLabel
     * @paramLabel maximumValueLabel
     * @paramLabel onEditingChanged
     */
    constructor<Label, ValueLabel, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, label: (param0: void)=> Label, minimumValueLabel: (param0: void)=> ValueLabel, maximumValueLabel: (param0: void)=> ValueLabel, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel label
     * @paramLabel onEditingChanged
     */
    constructor<Label, ValueLabel = SwiftUI.EmptyView, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, label: (param0: void)=> Label, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel label
     * @paramLabel onEditingChanged
     */
    constructor<Label, ValueLabel = SwiftUI.EmptyView, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, label: (param0: void)=> Label, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.EmptyView, ValueLabel = SwiftUI.EmptyView, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.EmptyView, ValueLabel = SwiftUI.EmptyView, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel onEditingChanged
     * @paramLabel minimumValueLabel
     * @paramLabel maximumValueLabel
     * @paramLabel label
     */
    constructor<Label, ValueLabel, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, onEditingChanged: (param0: (Swift.Bool))=> void, minimumValueLabel: ValueLabel, maximumValueLabel: ValueLabel, label: (param0: void)=> Label);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel onEditingChanged
     * @paramLabel minimumValueLabel
     * @paramLabel maximumValueLabel
     * @paramLabel label
     */
    constructor<Label, ValueLabel, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void, minimumValueLabel: ValueLabel, maximumValueLabel: ValueLabel, label: (param0: void)=> Label);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel onEditingChanged
     * @paramLabel label
     */
    constructor<Label, ValueLabel = SwiftUI.EmptyView, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, onEditingChanged: (param0: (Swift.Bool))=> void, label: (param0: void)=> Label);
    /**
     * Creates a slider to select a value from a given range, subject to a
 
step increment, which displays the provided labels.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel onEditingChanged
     * @paramLabel label
     */
    constructor<Label, ValueLabel = SwiftUI.EmptyView, V, V.Stride>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void, label: (param0: void)=> Label);
}