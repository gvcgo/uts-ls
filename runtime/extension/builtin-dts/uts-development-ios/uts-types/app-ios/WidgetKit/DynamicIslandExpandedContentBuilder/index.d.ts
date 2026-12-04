import * as SwiftUI from 'SwiftUI';
import * as WidgetKit from 'WidgetKit';

/**
 * A result builder that constructs the content of an expanded Live Activity in the Dynamic Island.
 */
export class DynamicIslandExpandedContentBuilder{
    /**
     * @paramLabel first
     */
    static buildPartialBlock<C>(first: WidgetKit.DynamicIslandExpandedRegion<C>): WidgetKit.DynamicIslandExpandedContent<some>;
    /**
     * @paramLabel first
     */
    static buildPartialBlock<C>(first: WidgetKit.DynamicIslandExpandedContent<C>): WidgetKit.DynamicIslandExpandedContent<some>;
    /**
     * @paramLabel accumulated
     * @paramLabel next
     */
    static buildPartialBlock<C0, C1>(accumulated: WidgetKit.DynamicIslandExpandedContent<C0>, next: WidgetKit.DynamicIslandExpandedRegion<C1>): WidgetKit.DynamicIslandExpandedContent<some>;
    /**
     * @paramLabel accumulated
     * @paramLabel next
     */
    static buildPartialBlock<C0, C1>(accumulated: WidgetKit.DynamicIslandExpandedContent<C0>, next: WidgetKit.DynamicIslandExpandedContent<C1>): WidgetKit.DynamicIslandExpandedContent<some>;
}