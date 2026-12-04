import * as Self from 'Self';
import * as WidgetKit from 'WidgetKit';

export interface IntentTimelineProvider<Self.Entry, Self.Intent>{
    /**
     * Returns a set of intent recommendations you use to offer pre-configured
 
widgets on platforms that don’t offer a dedicated user interface for
 
customizing widget intents.
     */
    recommendations<IntentTimelineProvider>(): WidgetKit.IntentRecommendation<Self.Intent>[];
    /**
     * Provides a timeline entry representing a placeholder version of the
 
widget.
     * @paramLabel in
     */
    placeholder<IntentTimelineProvider>(_in: WidgetKit.TimelineProviderContext): Self.Entry;
    /**
     * Provides a timeline entry representing the current time and state of a
 
widget.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel completion
     */
    getSnapshot<IntentTimelineProvider>(_for: Self.Intent, _in: WidgetKit.TimelineProviderContext, completion: (param0: (Self.Entry))=> void): void;
    /**
     * Provides an array of timeline entries for the current time and,
 
optionally, any future times to update a widget.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel completion
     */
    getTimeline<IntentTimelineProvider>(_for: Self.Intent, _in: WidgetKit.TimelineProviderContext, completion: (param0: (WidgetKit.Timeline<Self.Entry>))=> void): void;
    /**
     * Returns a set of intent recommendations you use to offer pre-configured
 
widgets on platforms that don’t offer a dedicated user interface for
 
customizing widget intents.
     */
    recommendations<IntentTimelineProvider>(): WidgetKit.IntentRecommendation<Self.Intent>[];
}