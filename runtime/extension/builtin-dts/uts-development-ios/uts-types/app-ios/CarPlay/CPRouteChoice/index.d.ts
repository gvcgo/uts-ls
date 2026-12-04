import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A possible route for a trip.
 */
export class CPRouteChoice extends ObjectiveC.NSObject{
    /**
     * Creates a route choice.
     * @paramLabel summaryVariants
     * @paramLabel additionalInformationVariants
     * @paramLabel selectionSummaryVariants
     */
    constructor(summaryVariants: Swift.String[], additionalInformationVariants: Swift.String[], selectionSummaryVariants: Swift.String[]);
    /**
     * An array of summary variants.
     */
    summaryVariants: Swift.String[]
    /**
     * An array of selection summary variants.
     */
    selectionSummaryVariants: Swift.String[]
    /**
     * An array of variants providing additional information about the route choice.
     */
    additionalInformationVariants: Swift.String[]
    /**
     * An object containing custom information associated with the route choice.
     */
    userInfo: any
}