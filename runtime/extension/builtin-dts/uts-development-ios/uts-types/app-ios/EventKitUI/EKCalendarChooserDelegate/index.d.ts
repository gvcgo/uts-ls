import * as EventKitUI from 'EventKitUI';

/**
 * Methods a calendar chooser's delegate may use to receive notifications.
 */
export interface EKCalendarChooserDelegate<EKCalendarChooserDelegate> extends NSObjectProtocol{
    /**
     * Sent when a user changes the selection.
     * @paramLabel _
     */
    calendarChooserSelectionDidChange<EKCalendarChooserDelegate>(param1: EventKitUI.EKCalendarChooser): void;
    /**
     * Sent when a user selects one or more calendars.
     * @paramLabel _
     */
    calendarChooserDidFinish<EKCalendarChooserDelegate>(param1: EventKitUI.EKCalendarChooser): void;
    /**
     * Sent when the user cancels a calendar selection.
     * @paramLabel _
     */
    calendarChooserDidCancel<EKCalendarChooserDelegate>(param1: EventKitUI.EKCalendarChooser): void;
}