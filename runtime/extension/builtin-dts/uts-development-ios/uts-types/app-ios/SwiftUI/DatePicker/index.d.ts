import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control for selecting an absolute date.
 */
export class DatePicker<Label>{
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel selection
     * @paramLabel displayedComponents
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.ClosedRange<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.PartialRangeFrom<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.PartialRangeThrough<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents, label: (param0: void)=> Label);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.ClosedRange<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.PartialRangeFrom<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.PartialRangeThrough<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.ClosedRange<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.PartialRangeFrom<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
    /**
     * Creates an instance that selects a 
 on or before some end date.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel in
     * @paramLabel displayedComponents
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<Foundation.Date>, _in: Swift.PartialRangeThrough<Foundation.Date>, displayedComponents: SwiftUI.DatePickerComponents);
}