import * as ObjectiveC from 'ObjectiveC';

/**
 * A base object that tracks one or more dates a user selects from a calendar view.
 */
export class UICalendarSelection extends ObjectiveC.NSObject{
    /**
     * Informs the calendar view to update the view for selectable dates.
     */
    updateSelectableDates(): void;
}