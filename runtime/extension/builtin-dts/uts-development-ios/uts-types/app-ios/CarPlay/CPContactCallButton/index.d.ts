import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for calling the contact.
 */
export class CPContactCallButton extends CarPlay.CPButton{
    /**
     * Creates a button that invokes a handler when the user taps it. 
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPButton))=> void);
}