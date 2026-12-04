/**
 * The activation state of an event trigger.
 */
export enum HMEventTriggerActivationState{
    disabled,
    disabledNoHomeHub,
    disabledNoCompatibleHomeHub,
    disabledNoLocationServicesAuthorization,
    enabled,
}