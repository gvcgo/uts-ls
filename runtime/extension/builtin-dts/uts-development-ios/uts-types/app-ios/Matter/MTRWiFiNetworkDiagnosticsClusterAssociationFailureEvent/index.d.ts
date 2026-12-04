import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRWiFiNetworkDiagnosticsClusterAssociationFailureEvent extends ObjectiveC.NSObject{
    associationFailure: Foundation.NSNumber
    status: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}