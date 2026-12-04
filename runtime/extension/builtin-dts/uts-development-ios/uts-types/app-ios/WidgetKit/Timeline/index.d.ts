import * as WidgetKit from 'WidgetKit';

/**
 * An object that specifies a date for WidgetKit to update a widget’s view.
 */
export class Timeline<EntryType>{
    /**
     * An array of timeline entries.
     */
    entries: EntryType[]
    /**
     * The policy that determines the earliest date and time WidgetKit
 
requests a new timeline from a timeline provider.
     */
    policy: WidgetKit.TimelineReloadPolicy
    /**
     * Creates a timeline for when you want WidgetKit to update a widget’s
 
view.
     * @paramLabel entries
     * @paramLabel policy
     */
    constructor<EntryType>(entries: EntryType[], policy: WidgetKit.TimelineReloadPolicy);
}