import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A configuration object for changing the button titles on a trip preview.
 */
export class CPTripPreviewTextConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a trip preview text configuration object.
     * @paramLabel startButtonTitle
     * @paramLabel additionalRoutesButtonTitle
     * @paramLabel overviewButtonTitle
     */
    constructor(startButtonTitle: Swift.String, additionalRoutesButtonTitle: Swift.String, overviewButtonTitle: Swift.String);
    /**
     * The title displayed on the start button.
     */
    startButtonTitle: Swift.String
    /**
     * The title displayed on the routes button.
     */
    additionalRoutesButtonTitle: Swift.String
    /**
     * The title displayed on the overview button.
     */
    overviewButtonTitle: Swift.String
    /**
     * Creates a trip preview text configuration object.
     */
    constructor();
}