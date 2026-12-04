export * from "./OriginatingDeviceCategory"
export * from "./AccountType"

import * as VideoSubscriberAccount from 'VideoSubscriberAccount';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class VSUserAccount{
    updateURL: Foundation.URL
    requiresSystemTrust: Swift.Bool
    accountProviderIdentifier: Swift.String
    identifier: Swift.String
    accountType: VideoSubscriberAccount.VSUserAccount.AccountType
    isDeleted: Swift.Bool
    subscriptionBillingCycleEndDate: Foundation.Date
    tierIdentifiers: Swift.String[]
    billingIdentifier: Swift.String
    authenticationData: Swift.String
    isFromCurrentDevice: Swift.Bool
    deviceCategory: VideoSubscriberAccount.VSUserAccount.OriginatingDeviceCategory
    /**
     * @paramLabel accountType
     * @paramLabel updateURL
     * @paramLabel requiresSystemTrust
     * @paramLabel deleted
     * @paramLabel fromCurrentDevice
     */
    constructor(accountType: VideoSubscriberAccount.VSUserAccount.AccountType, updateURL: Foundation.URL, requiresSystemTrust: Swift.Bool, deleted: Swift.Bool, fromCurrentDevice: Swift.Bool);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}