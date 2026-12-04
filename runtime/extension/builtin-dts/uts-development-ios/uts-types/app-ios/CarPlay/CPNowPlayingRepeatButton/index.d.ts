import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for cycling through the available repeat modes.
 */
export class CPNowPlayingRepeatButton extends CarPlay.CPNowPlayingButton{
    /**
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
}