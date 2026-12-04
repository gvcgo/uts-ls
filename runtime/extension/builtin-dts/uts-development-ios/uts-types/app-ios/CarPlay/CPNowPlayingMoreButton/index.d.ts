import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for presenting more options to the user.
 */
export class CPNowPlayingMoreButton extends CarPlay.CPNowPlayingButton{
    /**
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
}