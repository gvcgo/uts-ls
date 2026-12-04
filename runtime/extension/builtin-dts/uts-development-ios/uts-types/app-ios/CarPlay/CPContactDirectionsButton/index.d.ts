import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for getting directions to the contact’s location.
 */
export class CPContactDirectionsButton extends CarPlay.CPButton{
    /**
     * Creates a button that invokes a handler when the user taps it. 
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPButton))=> void);
}