import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * A button for adding the current playing item to a collection.
 */
export class CPNowPlayingAddToLibraryButton extends CarPlay.CPNowPlayingButton{
    /**
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
}