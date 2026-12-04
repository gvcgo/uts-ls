import * as WidgetKit from 'WidgetKit';
import * as Foundation from 'Foundation';

export interface TimelineEntry{
    /**
     * The date for WidgetKit to render a widget.
     */
    date: Foundation.Date
    /**
     * The relevance of a widget’s content to the user.
     */
    relevance: WidgetKit.TimelineEntryRelevance
    /**
     * The relevance of a widget’s content to the user.
     */
    relevance: WidgetKit.TimelineEntryRelevance
}