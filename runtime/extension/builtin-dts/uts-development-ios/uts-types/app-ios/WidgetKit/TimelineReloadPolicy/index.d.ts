import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WidgetKit from 'WidgetKit';

/**
 * A type that indicates the earliest date WidgetKit requests a new timeline
 
from the widget’s provider.
 */
export class TimelineReloadPolicy{
    /**
     * A policy that specifies that WidgetKit requests a new timeline after
 
the last date in a timeline passes.
     */
    static atEnd: WidgetKit.TimelineReloadPolicy
    /**
     * A policy that specifies that the app prompts WidgetKit when a new
 
timeline is available.
     */
    static never: WidgetKit.TimelineReloadPolicy
    /**
     * A policy that specifies a future date for WidgetKit to request a new
 
timeline.
     * @paramLabel _
     */
    static after(param1: Foundation.Date): WidgetKit.TimelineReloadPolicy;
}