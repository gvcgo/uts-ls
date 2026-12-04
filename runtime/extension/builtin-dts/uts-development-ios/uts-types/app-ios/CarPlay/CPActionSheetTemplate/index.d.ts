import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays a modal action sheet.
 */
export class CPActionSheetTemplate extends CarPlay.CPTemplate{
    /**
     * Creates an action sheet template.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel actions
     */
    constructor(title: Swift.String, message: Swift.String, actions: CarPlay.CPAlertAction[]);
    /**
     * The title of the action sheet.
     */
    title: Swift.String
    /**
     * The descriptive message providing details about the reason for displaying the action sheet.
     */
    message: Swift.String
    /**
     * The list of actions available on the action sheet.
     */
    actions: CarPlay.CPAlertAction[]
}