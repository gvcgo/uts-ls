import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control that displays an editable text interface.
 */
export class TextField<Label>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel axis
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, axis: SwiftUI.Axis);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel prompt
     * @paramLabel axis
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text, axis: SwiftUI.Axis);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel axis
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, axis: SwiftUI.Axis);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel prompt
     * @paramLabel axis
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text, axis: SwiftUI.Axis);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel text
     * @paramLabel prompt
     * @paramLabel axis
     * @paramLabel label
     */
    constructor<Label>(text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text, axis: SwiftUI.Axis, label: (param0: void)=> Label);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel text
     * @paramLabel prompt
     * @paramLabel label
     */
    constructor<Label>(text: SwiftUI.Binding<Swift.String>, prompt: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onEditingChanged
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, onEditingChanged: (param0: (Swift.Bool))=> void, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, text: SwiftUI.Binding<Swift.String>, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onEditingChanged
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, onEditingChanged: (param0: (Swift.Bool))=> void, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel text
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, text: SwiftUI.Binding<Swift.String>, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel format
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, F>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding, format: F, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel format
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, S, F>(param1: S, value: SwiftUI.Binding, format: F, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel format
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, F>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<F.FormatInput>, format: F, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel format
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, S, F>(param1: S, value: SwiftUI.Binding<F.FormatInput>, format: F, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel value
     * @paramLabel format
     * @paramLabel prompt
     * @paramLabel label
     */
    constructor<Label, F>(value: SwiftUI.Binding, format: F, prompt: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel value
     * @paramLabel format
     * @paramLabel prompt
     * @paramLabel label
     */
    constructor<Label, F>(value: SwiftUI.Binding<F.FormatInput>, format: F, prompt: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel prompt
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, prompt: SwiftUI.Text);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel prompt
     * @paramLabel label
     */
    constructor<Label, V>(value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, prompt: SwiftUI.Text, label: (param0: void)=> Label);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel onEditingChanged
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, onEditingChanged: (param0: (Swift.Bool))=> void, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel onEditingChanged
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, onEditingChanged: (param0: (Swift.Bool))=> void, onCommit: (param0: void)=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel onEditingChanged
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, onEditingChanged: (param0: (Swift.Bool))=> void);
    /**
     * Create an instance which binds over an arbitrary type, 
.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel formatter
     * @paramLabel onCommit
     */
    constructor<Label = SwiftUI.Text, S, V>(param1: S, value: SwiftUI.Binding<V>, formatter: Foundation.Formatter, onCommit: (param0: void)=> void);
}