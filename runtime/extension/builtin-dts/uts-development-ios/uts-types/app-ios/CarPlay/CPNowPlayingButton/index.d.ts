import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * The abstract base class that Now Playing template buttons use.
 */
export class CPNowPlayingButton extends ObjectiveC.NSObject{
    /**
     * Creates a Now Playing button that invokes a handler.
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
    /**
     * A Boolean value that indicates whether the button is in an enabled state.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the button is in a selected state.
     */
    isSelected: Swift.Bool
}