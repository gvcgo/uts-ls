import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as WidgetKit from 'WidgetKit';

/**
 * The layout and configuration for a Live Activity that appears in the Dynamic Island.
 */
export class DynamicIsland{
    /**
     * Creates a configuration object with views that appear in various positions of the Dynamic Island.
     * @paramLabel expanded
     * @paramLabel compactLeading
     * @paramLabel compactTrailing
     * @paramLabel minimal
     */
    constructor<Expanded, CompactLeading, CompactTrailing, Minimal>(expanded: (param0: void)=> WidgetKit.DynamicIslandExpandedContent<Expanded>, compactLeading: (param0: void)=> CompactLeading, compactTrailing: (param0: void)=> CompactTrailing, minimal: (param0: void)=> Minimal);
    /**
     * Sets the URL that opens the corresponding app of a Live Activity when a user taps on the Live Activity.
     * @paramLabel _
     */
    widgetURL(param1: Foundation.URL): WidgetKit.DynamicIsland;
    /**
     * Sets the keyline tint color of a Live Activity that appears in the Dynamic Island.
     * @paramLabel _
     */
    keylineTint(param1: SwiftUI.Color): WidgetKit.DynamicIsland;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel for
     */
    contentMargins(param1: SwiftUI.Edge.Set, param2: Swift.Double, _for: WidgetKit.DynamicIslandMode): WidgetKit.DynamicIsland;
}