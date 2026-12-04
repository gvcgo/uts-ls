import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as iAd from 'iAd';

/**
 * The parent class you use to request an attribution response.
 */
export class ADClient extends ObjectiveC.NSObject{
    /**
     * Gets an instance of ADClient.
     */
    static shared(): iAd.ADClient;
    /**
     * Gets an attribution response.
     * @paramLabel _
     */
    requestAttributionDetails(param1: (param0: [, Error])=> void): void;
    /**
     * Gets an attribution response.
     */
    requestAttributionDetails(): ;
    /**
     * @paramLabel toSegments
     * @paramLabel replaceExisting
     */
    add(toSegments: Swift.String[], replaceExisting: Swift.Bool): void;
    constructor();
}