import * as IdentityLookup from 'IdentityLookup';

export interface ILMessageFilterCapabilitiesQueryHandling<ILMessageFilterCapabilitiesQueryHandling> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel context
     * @paramLabel completion
     */
    handle<ILMessageFilterCapabilitiesQueryHandling>(param1: IdentityLookup.ILMessageFilterCapabilitiesQueryRequest, context: IdentityLookup.ILMessageFilterExtensionContext, completion: (param0: (IdentityLookup.ILMessageFilterCapabilitiesQueryResponse))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel context
     */
    handle<ILMessageFilterCapabilitiesQueryHandling>(param1: IdentityLookup.ILMessageFilterCapabilitiesQueryRequest, context: IdentityLookup.ILMessageFilterExtensionContext): IdentityLookup.ILMessageFilterCapabilitiesQueryResponse;
}