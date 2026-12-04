import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for cycling through the available shuffle modes.
 */
export class CPNowPlayingShuffleButton extends CarPlay.CPNowPlayingButton{
    /**
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
}