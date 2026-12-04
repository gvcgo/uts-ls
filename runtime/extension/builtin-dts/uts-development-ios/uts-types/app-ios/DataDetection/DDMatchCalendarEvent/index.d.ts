import * as ObjectiveC from 'ObjectiveC';
import * as DataDetection from 'DataDetection';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class DDMatchCalendarEvent extends DataDetection.DDMatch{
    isAllDay: Swift.Bool
    startDate: Foundation.Date
    startTimeZone: Foundation.TimeZone
    endDate: Foundation.Date
    endTimeZone: Foundation.TimeZone
}