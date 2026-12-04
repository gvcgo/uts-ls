export * from "./ACErrorCode"
export * from "./ACAccountType"
export * from "./ACAccountStore"
export * from "./ACAccountCredentialRenewResult"
export * from "./ACAccountCredential"
export * from "./ACAccount"

import * as Accounts from 'Accounts';
import * as Swift from 'Swift';

export var ACAccountTypeIdentifierFacebook: Swift.String
export var ACAccountTypeIdentifierSinaWeibo: Swift.String
export var ACAccountTypeIdentifierTencentWeibo: Swift.String
export var ACAccountTypeIdentifierTwitter: Swift.String
export var ACErrorAccessDeniedByProtectionPolicy: Accounts.ACErrorCode
export var ACErrorAccessInfoInvalid: Accounts.ACErrorCode
export var ACErrorAccountAlreadyExists: Accounts.ACErrorCode
export var ACErrorAccountAuthenticationFailed: Accounts.ACErrorCode
export var ACErrorAccountMissingRequiredProperty: Accounts.ACErrorCode
export var ACErrorAccountNotFound: Accounts.ACErrorCode
export var ACErrorAccountTypeInvalid: Accounts.ACErrorCode
export var ACErrorClientPermissionDenied: Accounts.ACErrorCode
export var ACErrorCoreDataSaveFailed: Accounts.ACErrorCode
export var ACErrorCredentialItemNotExpired: Accounts.ACErrorCode
export var ACErrorCredentialItemNotFound: Accounts.ACErrorCode
export var ACErrorCredentialNotFound: Accounts.ACErrorCode
export var ACErrorDeniedByPlugin: Accounts.ACErrorCode
export var ACErrorDomain: Swift.String
export var ACErrorFailedSerializingAccountInfo: Accounts.ACErrorCode
export var ACErrorFetchCredentialFailed: Accounts.ACErrorCode
export var ACErrorInvalidClientBundleID: Accounts.ACErrorCode
export var ACErrorInvalidCommand: Accounts.ACErrorCode
export var ACErrorMissingTransportMessageID: Accounts.ACErrorCode
export var ACErrorPermissionDenied: Accounts.ACErrorCode
export var ACErrorRemoveCredentialFailed: Accounts.ACErrorCode
export var ACErrorStoreCredentialFailed: Accounts.ACErrorCode
export var ACErrorUnknown: Accounts.ACErrorCode
export var ACErrorUpdatingNonexistentAccount: Accounts.ACErrorCode
export var ACFacebookAppIdKey: Swift.String
export var ACFacebookAudienceEveryone: Swift.String
export var ACFacebookAudienceFriends: Swift.String
export var ACFacebookAudienceKey: Swift.String
export var ACFacebookAudienceOnlyMe: Swift.String
export var ACFacebookPermissionsKey: Swift.String
export var ACTencentWeiboAppIdKey: Swift.String