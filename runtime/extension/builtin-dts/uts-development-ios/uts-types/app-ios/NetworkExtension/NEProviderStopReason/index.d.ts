/**
 * Reasons why the provider extension was stopped.
 */
export enum NEProviderStopReason{
    none,
    userInitiated,
    providerFailed,
    noNetworkAvailable,
    unrecoverableNetworkChange,
    providerDisabled,
    authenticationCanceled,
    configurationFailed,
    idleTimeout,
    configurationDisabled,
    configurationRemoved,
    superceded,
    userLogout,
    userSwitch,
    connectionFailed,
    sleep,
    appUpdate,
}