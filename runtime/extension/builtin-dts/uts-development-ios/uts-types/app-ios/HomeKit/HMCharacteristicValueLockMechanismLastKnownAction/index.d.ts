/**
 * Possible values for the last known action of the locking mechanism.
 */
export enum HMCharacteristicValueLockMechanismLastKnownAction{
    securedUsingPhysicalMovementInterior,
    unsecuredUsingPhysicalMovementInterior,
    securedUsingPhysicalMovementExterior,
    unsecuredUsingPhysicalMovementExterior,
    securedWithKeypad,
    unsecuredWithKeypad,
    securedRemotely,
    unsecuredRemotely,
    securedWithAutomaticSecureTimeout,
    securedUsingPhysicalMovement,
    unsecuredUsingPhysicalMovement,
}