/**
 * Errors that prevent unregistration of fonts for a specified font file URL.
 */
export enum CTFontManagerError{
    fileNotFound,
    insufficientPermissions,
    unrecognizedFormat,
    invalidFontData,
    alreadyRegistered,
    exceededResourceLimit,
    assetNotFound,
    notRegistered,
    inUse,
    systemRequired,
    registrationFailed,
    missingEntitlement,
    insufficientInfo,
    cancelledByUser,
    duplicatedName,
    invalidFilePath,
    unsupportedScope,
}