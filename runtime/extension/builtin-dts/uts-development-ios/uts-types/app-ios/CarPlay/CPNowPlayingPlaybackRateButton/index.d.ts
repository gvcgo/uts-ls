import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for cycling through the available playback rates.
 */
export class CPNowPlayingPlaybackRateButton extends CarPlay.CPNowPlayingButton{
    /**
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
}