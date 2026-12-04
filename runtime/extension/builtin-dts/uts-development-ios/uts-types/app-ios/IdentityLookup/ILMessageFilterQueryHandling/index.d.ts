import * as IdentityLookup from 'IdentityLookup';

export interface ILMessageFilterQueryHandling<ILMessageFilterQueryHandling> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel context
     * @paramLabel completion
     */
    handle<ILMessageFilterQueryHandling>(param1: IdentityLookup.ILMessageFilterQueryRequest, context: IdentityLookup.ILMessageFilterExtensionContext, completion: (param0: (IdentityLookup.ILMessageFilterQueryResponse))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel context
     */
    handle<ILMessageFilterQueryHandling>(param1: IdentityLookup.ILMessageFilterQueryRequest, context: IdentityLookup.ILMessageFilterExtensionContext): IdentityLookup.ILMessageFilterQueryResponse;
}