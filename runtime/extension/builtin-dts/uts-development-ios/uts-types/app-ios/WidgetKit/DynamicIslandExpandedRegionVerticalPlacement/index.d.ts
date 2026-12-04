import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * Defines vertical view positions of an expanded Live Activity that appears in the Dynamic Island.
 */
export class DynamicIslandExpandedRegionVerticalPlacement{
    /**
     * The system’s default vertical placement.
     */
    static default: WidgetKit.DynamicIslandExpandedRegionVerticalPlacement
    /**
     * Push content below its default position if it’s too wide to fit next to the TrueDepth camera.
     */
    static belowIfTooWide: WidgetKit.DynamicIslandExpandedRegionVerticalPlacement
}