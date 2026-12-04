import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A control used to select a color from the system color picker UI.
 */
export class ColorPicker<Label>{
    /**
     * Creates a color picker with a text label generated from a title string.
     * @paramLabel selection
     * @paramLabel supportsOpacity
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<SwiftUI.Color>, supportsOpacity: Swift.Bool, label: (param0: void)=> Label);
    /**
     * Creates a color picker with a text label generated from a title string.
     * @paramLabel selection
     * @paramLabel supportsOpacity
     * @paramLabel label
     */
    constructor<Label>(selection: SwiftUI.Binding<CoreGraphics.CGColor>, supportsOpacity: Swift.Bool, label: (param0: void)=> Label);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates a color picker with a text label generated from a title string.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel supportsOpacity
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<SwiftUI.Color>, supportsOpacity: Swift.Bool);
    /**
     * Creates a color picker with a text label generated from a title string.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel supportsOpacity
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<SwiftUI.Color>, supportsOpacity: Swift.Bool);
    /**
     * Creates a color picker with a text label generated from a title string.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel supportsOpacity
     */
    constructor<Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, selection: SwiftUI.Binding<CoreGraphics.CGColor>, supportsOpacity: Swift.Bool);
    /**
     * Creates a color picker with a text label generated from a title string.
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel supportsOpacity
     */
    constructor<Label = SwiftUI.Text, S>(param1: S, selection: SwiftUI.Binding<CoreGraphics.CGColor>, supportsOpacity: Swift.Bool);
}