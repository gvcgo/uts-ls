import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A controller that provides shortcut buttons for the CarPlay Dashboard.
 */
export class CPDashboardController extends ObjectiveC.NSObject{
    /**
     * An array of shortcut buttons to display on the CarPlay Dashboard.
     */
    shortcutButtons: CarPlay.CPDashboardButton[]
}