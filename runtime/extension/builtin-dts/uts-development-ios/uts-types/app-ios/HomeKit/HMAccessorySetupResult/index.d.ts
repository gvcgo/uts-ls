import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A result object describing information about a successful accessory setup request.
 */
export class HMAccessorySetupResult extends ObjectiveC.NSObject{
    /**
     * The home that accessories were added to.
     */
    homeUniqueIdentifier: Foundation.UUID
    /**
     * The values corresponding to accessories that are set up.
     */
    accessoryUniqueIdentifiers: Foundation.UUID[]
}