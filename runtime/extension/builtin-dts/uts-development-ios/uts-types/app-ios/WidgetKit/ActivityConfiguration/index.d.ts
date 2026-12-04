import * as SwiftUI from 'SwiftUI';
import * as ActivityKit from 'ActivityKit';
import * as WidgetKit from 'WidgetKit';

/**
 * An object that describes the content of a Live Activity.
 */
export class ActivityConfiguration<Attributes>{
    /**
     * Creates a configuration object for a Live Activity.
     * @paramLabel for
     * @paramLabel content
     * @paramLabel dynamicIsland
     */
    constructor<Attributes, Content>(_for: Attributes, content: (param0: (WidgetKit.ActivityViewContext<Attributes>))=> Content, dynamicIsland: (param0: (WidgetKit.ActivityViewContext<Attributes>))=> WidgetKit.DynamicIsland);
    /**
     * The content and behavior of this widget.
     */
    body: some
}