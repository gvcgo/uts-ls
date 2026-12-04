import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Additional information about data flowing through a per-app VPN provider.
 */
export class NEFlowMetaData extends ObjectiveC.NSObject{
    /**
     * A 
 object containing a unique hash value of the source application. This value changes between different versions of an application.
     */
    sourceAppUniqueIdentifier: Foundation.Data
    /**
     * An 
 containing the signing identifier of the source application.
     */
    sourceAppSigningIdentifier: Swift.String
    constructor();
}