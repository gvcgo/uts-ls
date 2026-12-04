import * as WidgetKit from 'WidgetKit';
import * as Self from 'Self';

export interface TimelineProvider<Self.Entry>{
    /**
     * Provides a timeline entry representing a placeholder version of the
 
widget.
     * @paramLabel in
     */
    placeholder<TimelineProvider>(_in: WidgetKit.TimelineProviderContext): Self.Entry;
    /**
     * Provides a timeline entry that represents the current time and state of a
 
widget.
     * @paramLabel in
     * @paramLabel completion
     */
    getSnapshot<TimelineProvider>(_in: WidgetKit.TimelineProviderContext, completion: (param0: (Self.Entry))=> void): void;
    /**
     * Provides an array of timeline entries for the current time and,
 
optionally, any future times to update a widget.
     * @paramLabel in
     * @paramLabel completion
     */
    getTimeline<TimelineProvider>(_in: WidgetKit.TimelineProviderContext, completion: (param0: (WidgetKit.Timeline<Self.Entry>))=> void): void;
}