import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as IdentityLookup from 'IdentityLookup';

export class ILMessageFilterExtensionContext extends Foundation.NSExtensionContext{
    /**
     * @paramLabel completion
     */
    deferQueryRequestToNetwork(completion: (param0: [IdentityLookup.ILNetworkResponse, Error])=> void): void;
    deferQueryRequestToNetwork(): IdentityLookup.ILNetworkResponse;
    constructor();
}