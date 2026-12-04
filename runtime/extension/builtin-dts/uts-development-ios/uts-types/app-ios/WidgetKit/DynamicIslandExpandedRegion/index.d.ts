import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * A structure that defines and positions the content of an expanded Live Activity in the Dynamic Island.
 
on the Home Screen.
 */
export class DynamicIslandExpandedRegion<Content>{
    /**
     * Creates the object that defines and positions the content of an expanded Live Activity in the
 
Dynamic Island.
     * @paramLabel _
     * @paramLabel priority
     * @paramLabel content
     */
    constructor<Content>(param1: WidgetKit.DynamicIslandExpandedRegionPosition, priority: Swift.Double, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel _
     */
    contentMargins<Content>(param1: SwiftUI.Edge.Set, param2: Swift.Double): WidgetKit.DynamicIslandExpandedRegion<Content>;
}