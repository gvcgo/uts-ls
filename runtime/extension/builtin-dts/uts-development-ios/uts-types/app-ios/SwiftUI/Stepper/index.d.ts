import * as Foundation from 'Foundation';
import * as F from 'F';
import * as V from 'V';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control that performs increment and decrement actions.
 */
export class Stepper<Label>{
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel label
     * @paramLabel onIncrement
     * @paramLabel onDecrement
     * @paramLabel onEditingChanged
     */
    constructor<Label>(label: (param0: void)=> Label, onIncrement: (param0: void)=> void, onDecrement: (param0: void)=> void, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel value
     * @paramLabel step
     * @paramLabel label
     * @paramLabel onEditingChanged
     */
    constructor<Label, V>(value: SwiftUI.Binding<V>, step: V.Stride, label: (param0: void)=> Label, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel label
     * @paramLabel onEditingChanged
     */
    constructor<Label, V>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, label: (param0: void)=> Label, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel onIncrement
     * @paramLabel onDecrement
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, onIncrement: (param0: void)=> void, onDecrement: (param0: void)=> void, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel onIncrement
     * @paramLabel onDecrement
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, onIncrement: (param0: void)=> void, onDecrement: (param0: void)=> void, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel step
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel step
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel value
     * @paramLabel step
     * @paramLabel format
     * @paramLabel label
     * @paramLabel onEditingChanged
     */
    constructor<Label, F, F.FormatInput>(value: SwiftUI.Binding<F.FormatInput>, step: F.FormatInput.Stride, format: F, label: (param0: void)=> Label, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel format
     * @paramLabel label
     * @paramLabel onEditingChanged
     */
    constructor<Label, F, F.FormatInput>(value: SwiftUI.Binding<F.FormatInput>, _in: Swift.ClosedRange<F.FormatInput>, step: F.FormatInput.Stride, format: F, label: (param0: void)=> Label, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel step
     * @paramLabel format
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, F, F.FormatInput>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<F.FormatInput>, step: F.FormatInput.Stride, format: F, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel step
     * @paramLabel format
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S, F, F.FormatInput>(param1: S, value: SwiftUI.Binding<F.FormatInput>, step: F.FormatInput.Stride, format: F, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel format
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, F, F.FormatInput>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<F.FormatInput>, _in: Swift.ClosedRange<F.FormatInput>, step: F.FormatInput.Stride, format: F, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel format
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S, F, F.FormatInput>(param1: S, value: SwiftUI.Binding<F.FormatInput>, _in: Swift.ClosedRange<F.FormatInput>, step: F.FormatInput.Stride, format: F, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel onIncrement
     * @paramLabel onDecrement
     * @paramLabel onEditingChanged
     * @paramLabel label
     */
    constructor<Label>(onIncrement: (param0: void)=> void, onDecrement: (param0: void)=> void, onEditingChanged: (param0: (Swift.Bool))=> void, label: (param0: void)=> Label);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel value
     * @paramLabel step
     * @paramLabel onEditingChanged
     * @paramLabel label
     */
    constructor<Label, V>(value: SwiftUI.Binding<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void, label: (param0: void)=> Label);
    /**
     * Creates a stepper instance that performs the closures you provide when
 
the user increments or decrements the stepper.
     * @paramLabel value
     * @paramLabel in
     * @paramLabel step
     * @paramLabel onEditingChanged
     * @paramLabel label
     */
    constructor<Label, V>(value: SwiftUI.Binding<V>, _in: Swift.ClosedRange<V>, step: V.Stride, onEditingChanged: (param0: (Swift.Bool))=> void, label: (param0: void)=> Label);
}