export * from "./Code"

import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';

/**
 * An error HomeKit returns.
 */
export class HMError{
    _nsError: Foundation.NSError
    /**
     * Initialize the error object.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that identifies the HomeKit error domain.
     */
    static errorDomain: Swift.String
    /**
     * An unexpected error.
     */
    static unexpectedError: HomeKit.HMError.Code
    /**
     * An error indicating the container already contains the object you are trying to add.
     */
    static alreadyExists: HomeKit.HMError.Code
    /**
     * An error indicating the object was not found in the container.
     */
    static notFound: HomeKit.HMError.Code
    /**
     * An error indicating the object is invalid for the given operation.
     */
    static invalidParameter: HomeKit.HMError.Code
    /**
     * An error indicating the accessory is not reachable over the network.
     */
    static accessoryNotReachable: HomeKit.HMError.Code
    /**
     * An attempt to modify a read-only value.
     */
    static readOnlyCharacteristic: HomeKit.HMError.Code
    /**
     * An attempt to read from a write-only characteristic.
     */
    static writeOnlyCharacteristic: HomeKit.HMError.Code
    /**
     * An attempt to register for notifications from an accessory that does not support notifications.
     */
    static notificationNotSupported: HomeKit.HMError.Code
    /**
     * An error indicating the operation timed out.
     */
    static operationTimedOut: HomeKit.HMError.Code
    /**
     * An error indicating the accessory is off.
     */
    static accessoryPoweredOff: HomeKit.HMError.Code
    /**
     * An error indicating the current user doesn’t have privileges to perform the operation.
     */
    static accessDenied: HomeKit.HMError.Code
    /**
     * An attempt to associate an object with a home when it’s already associated with another home.
     */
    static objectAssociatedToAnotherHome: HomeKit.HMError.Code
    /**
     * An attempt to perform an operation on an object that is not associated to any home.
     */
    static objectNotAssociatedToAnyHome: HomeKit.HMError.Code
    /**
     * An attempt to associate an object with a home when it’s already associated with that home.
     */
    static objectAlreadyAssociatedToHome: HomeKit.HMError.Code
    /**
     * An error indicating the accessory is busy.
     */
    static accessoryIsBusy: HomeKit.HMError.Code
    /**
     * An error indicating the operation is already in progress.
     */
    static operationInProgress: HomeKit.HMError.Code
    /**
     * An error indicating the accessory is out of resources.
     */
    static accessoryOutOfResources: HomeKit.HMError.Code
    /**
     * An error indicating insufficient privileges for the operation.
     */
    static insufficientPrivileges: HomeKit.HMError.Code
    /**
     * An attempt to pair with the accessory has failed.
     */
    static accessoryPairingFailed: HomeKit.HMError.Code
    /**
     * An error indicating an invalid data format was specified.
     */
    static invalidDataFormatSpecified: HomeKit.HMError.Code
    /**
     * An error indicating that nil was passed for an operation that does not accept nil.
     */
    static nilParameter: HomeKit.HMError.Code
    /**
     * An error indicating an unconfigured parameter.
     */
    static unconfiguredParameter: HomeKit.HMError.Code
    /**
     * An attempt to use an abstract base class in an operation instead of a concrete subclass.
     */
    static invalidClass: HomeKit.HMError.Code
    /**
     * An error indicating the user canceled the operation.
     */
    static operationCancelled: HomeKit.HMError.Code
    /**
     * An attempt to add the room that represents the entire home to a zone.
     */
    static roomForHomeCannotBeInZone: HomeKit.HMError.Code
    /**
     * An attempt to execute an action set with no actions.
     */
    static noActionsInActionSet: HomeKit.HMError.Code
    /**
     * An attempt to activate a trigger with no action sets.
     */
    static noRegisteredActionSets: HomeKit.HMError.Code
    /**
     * An error indicating a missing parameter.
     */
    static missingParameter: HomeKit.HMError.Code
    /**
     * An attempt to activate a timer trigger with a date in the past.
     */
    static fireDateInPast: HomeKit.HMError.Code
    /**
     * An attempt to change the room that represents the entire home.
     */
    static roomForHomeCannotBeUpdated: HomeKit.HMError.Code
    /**
     * An attempt to add an action that exists in one action set to another action set.
     */
    static actionInAnotherActionSet: HomeKit.HMError.Code
    /**
     * An attempt to give the name of one object to another object in the home.
     */
    static objectWithSimilarNameExistsInHome: HomeKit.HMError.Code
    /**
     * An attempt to assign a home the same name as an existing home.
     */
    static homeWithSimilarNameExists: HomeKit.HMError.Code
    /**
     * An attempt to rename an object with its current name.
     */
    static renameWithSimilarName: HomeKit.HMError.Code
    /**
     * An attempt to remove a bridged accessory. 
     */
    static cannotRemoveNonBridgeAccessory: HomeKit.HMError.Code
    /**
     * An attempt to name an object with prohibited characters. 
     */
    static nameContainsProhibitedCharacters: HomeKit.HMError.Code
    /**
     * An attempt to start the name of an object with invalid characters. 
     */
    static nameDoesNotStartWithValidCharacters: HomeKit.HMError.Code
    /**
     * An error indicating the user’s ID is not a valid email address.
     */
    static userIDNotEmailAddress: HomeKit.HMError.Code
    /**
     * An error indicating the user canceled the add user operation.
     */
    static userDeclinedAddingUser: HomeKit.HMError.Code
    /**
     * An error indicating the user canceled the remove user operation.
     */
    static userDeclinedRemovingUser: HomeKit.HMError.Code
    /**
     * An error indicating the user declined the invitation.
     */
    static userDeclinedInvite: HomeKit.HMError.Code
    /**
     * A user management error not covered by the other errors.
     */
    static userManagementFailed: HomeKit.HMError.Code
    /**
     * An error indicating the recurrence interval is too short.
     */
    static recurrenceTooSmall: HomeKit.HMError.Code
    /**
     * An attempt to use an invalid value type.
     */
    static invalidValueType: HomeKit.HMError.Code
    /**
     * An attempt to use a numeric value lower than the specified minimum value.
     */
    static valueLowerThanMinimum: HomeKit.HMError.Code
    /**
     * An attempt to use a numeric value higher than the specified maximum value.
     */
    static valueHigherThanMaximum: HomeKit.HMError.Code
    /**
     * An attempt to use a string longer than the maximum allowed.
     */
    static stringLongerThanMaximum: HomeKit.HMError.Code
    /**
     * An error indicating access to the home is not authorized.
     */
    static homeAccessNotAuthorized: HomeKit.HMError.Code
    /**
     * An attempt to use an unsupported operation.
     */
    static operationNotSupported: HomeKit.HMError.Code
    /**
     * An error indicating the maximum object count has been reached.
     */
    static maximumObjectLimitReached: HomeKit.HMError.Code
    /**
     * An error indicating the accessory sent an invalid response.
     */
    static accessorySentInvalidResponse: HomeKit.HMError.Code
    /**
     * An attempt to use a string shorter than the required minimum.
     */
    static stringShorterThanMinimum: HomeKit.HMError.Code
    /**
     * An error that does not have a more specific error code.
     */
    static genericError: HomeKit.HMError.Code
    /**
     * A security failure.
     */
    static securityFailure: HomeKit.HMError.Code
    /**
     * A communication failure.
     */
    static communicationFailure: HomeKit.HMError.Code
    /**
     * A message authentication failure.
     */
    static messageAuthenticationFailed: HomeKit.HMError.Code
    /**
     * An error indicating an invalid message size.
     */
    static invalidMessageSize: HomeKit.HMError.Code
    /**
     * An error indicating that accessory discovery failed.
     */
    static accessoryDiscoveryFailed: HomeKit.HMError.Code
    /**
     * An error with the client request.
     */
    static clientRequestError: HomeKit.HMError.Code
    /**
     * An error with the accessory’s response.
     */
    static accessoryResponseError: HomeKit.HMError.Code
    /**
     * An error indicating the provided name has invalid characters at the end.
     */
    static nameDoesNotEndWithValidCharacters: HomeKit.HMError.Code
    /**
     * An error indicating a blocked accessory.
     */
    static accessoryIsBlocked: HomeKit.HMError.Code
    /**
     * An error indicating an invalid service type.
     */
    static invalidAssociatedServiceType: HomeKit.HMError.Code
    /**
     * An attempt to execute the action set failed.
     */
    static actionSetExecutionFailed: HomeKit.HMError.Code
    /**
     * An attempt to execute the action set was only partially successful.
     */
    static actionSetExecutionPartialSuccess: HomeKit.HMError.Code
    /**
     * An error indicating the execution of the action set is in progress.
     */
    static actionSetExecutionInProgress: HomeKit.HMError.Code
    /**
     * An error indicating the accessory is out of compliance.
     */
    static accessoryOutOfCompliance: HomeKit.HMError.Code
    /**
     * An attempt to reset the data failed.
     */
    static dataResetFailure: HomeKit.HMError.Code
    /**
     * An error indicating the notification is already enabled.
     */
    static notificationAlreadyEnabled: HomeKit.HMError.Code
    /**
     * An error indicating the recurrence rule is not on the specified boundaries.
     */
    static recurrenceMustBeOnSpecifiedBoundaries: HomeKit.HMError.Code
    /**
     * An error indicating the date is not on the specified boundaries.
     */
    static dateMustBeOnSpecifiedBoundaries: HomeKit.HMError.Code
    /**
     * An error indicating the trigger cannot be activated because it is set too far in the future.
     */
    static cannotActivateTriggerTooFarInFuture: HomeKit.HMError.Code
    /**
     * An attempt to use a recurrence period that is too large.
     */
    static recurrenceTooLarge: HomeKit.HMError.Code
    /**
     * An error indicating a partially successful read/write operation.
     */
    static readWritePartialSuccess: HomeKit.HMError.Code
    /**
     * An error indicating a failed read/write operation.
     */
    static readWriteFailure: HomeKit.HMError.Code
    /**
     * An error indicating the user is not signed into iCloud.
     */
    static notSignedIntoiCloud: HomeKit.HMError.Code
    /**
     * An error indicating Keychain syncing is not enabled for the user.
     */
    static keychainSyncNotEnabled: HomeKit.HMError.Code
    /**
     * An error indicating a data synchronization operation is in progress.
     */
    static cloudDataSyncInProgress: HomeKit.HMError.Code
    /**
     * An error indicating the network is unavailable.
     */
    static networkUnavailable: HomeKit.HMError.Code
    /**
     * A failed attempt to add an accessory.
     */
    static addAccessoryFailed: HomeKit.HMError.Code
    /**
     * An error indicating a required entitlement is not available.
     */
    static missingEntitlement: HomeKit.HMError.Code
    /**
     * An error indicating a non-bridge accessory cannot be unblocked.
     */
    static cannotUnblockNonBridgeAccessory: HomeKit.HMError.Code
    /**
     * An error indicating the device is locked.
     */
    static deviceLocked: HomeKit.HMError.Code
    /**
     * An error indicating the built-in action set cannot be removed.
     */
    static cannotRemoveBuiltinActionSet: HomeKit.HMError.Code
    /**
     * An error indicating the home’s location is disabled.
     */
    static locationForHomeDisabled: HomeKit.HMError.Code
    /**
     * An error indicating location services are not authorized.
     */
    static notAuthorizedForLocationServices: HomeKit.HMError.Code
    /**
     * An error described in the device’s user manual.
     */
    static referToUserManual: HomeKit.HMError.Code
    /**
     * An error indicating the authorization data is invalid or missing.
     */
    static invalidOrMissingAuthorizationData: HomeKit.HMError.Code
    /**
     * An error indicating the bridged accessory cannot be reached.
     */
    static bridgedAccessoryNotReachable: HomeKit.HMError.Code
    /**
     * An error indicating microphone access is not authorized.
     */
    static notAuthorizedForMicrophoneAccess: HomeKit.HMError.Code
    /**
     * An error indicating an incompatible network.
     */
    static incompatibleNetwork: HomeKit.HMError.Code
    /**
     * An error indicating no home hub found.
     */
    static noHomeHub: HomeKit.HMError.Code
    /**
     * An error indicating no compatible home hub found.
     */
    static noCompatibleHomeHub: HomeKit.HMError.Code
    /**
     * The accessory is incompatible.
     */
    static incompatibleAccessory: HomeKit.HMError.Code
    /**
     * No compatible home hub found.
     */
    static incompatibleHomeHub: HomeKit.HMError.Code
    /**
     * An object with a similar name already exists.
     */
    static objectWithSimilarNameExists: HomeKit.HMError.Code
    /**
     * The ownership code did not match.
     */
    static ownershipFailure: HomeKit.HMError.Code
    /**
     * The home already has the maximum number of accessories of the given type.
     */
    static maximumAccessoriesOfTypeInHome: HomeKit.HMError.Code
    /**
     * WiFi credential generation failed.
     */
    static wiFiCredentialGenerationFailed: HomeKit.HMError.Code
    /**
     * An enterprise network doesn’t support this accessory.
     */
    static enterpriseNetworkNotSupported: HomeKit.HMError.Code
    /**
     * An accessory did not respond timely.
     */
    static timedOutWaitingForAccessory: HomeKit.HMError.Code
    /**
     * The accessory failed to communicate.
     */
    static accessoryCommunicationFailure: HomeKit.HMError.Code
    /**
     * The accessory failed to join the network.
     */
    static failedToJoinNetwork: HomeKit.HMError.Code
    /**
     * The accessory is suspended.
     */
    static accessoryIsSuspended: HomeKit.HMError.Code
}