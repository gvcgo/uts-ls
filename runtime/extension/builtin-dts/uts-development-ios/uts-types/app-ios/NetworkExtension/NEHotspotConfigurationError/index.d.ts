/**
 * Error values returned by hotspot configuration manager methods.
 */
export enum NEHotspotConfigurationError{
    invalid,
    invalidSSID,
    invalidWPAPassphrase,
    invalidWEPPassphrase,
    invalidEAPSettings,
    invalidHS20Settings,
    invalidHS20DomainName,
    userDenied,
    internal,
    pending,
    systemConfiguration,
    unknown,
    joinOnceNotSupported,
    alreadyAssociated,
    applicationIsNotInForeground,
    invalidSSIDPrefix,
}