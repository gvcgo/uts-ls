export * from "./Code"

import * as Swift from 'Swift';
import * as Photos from 'Photos';
import * as Foundation from 'Foundation';

export class PHPhotosError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static internalError: Photos.PHPhotosError.Code
    static userCancelled: Photos.PHPhotosError.Code
    static libraryVolumeOffline: Photos.PHPhotosError.Code
    static relinquishingLibraryBundleToWriter: Photos.PHPhotosError.Code
    static switchingSystemPhotoLibrary: Photos.PHPhotosError.Code
    static networkAccessRequired: Photos.PHPhotosError.Code
    static networkError: Photos.PHPhotosError.Code
    static identifierNotFound: Photos.PHPhotosError.Code
    static multipleIdentifiersFound: Photos.PHPhotosError.Code
    static changeNotSupported: Photos.PHPhotosError.Code
    static operationInterrupted: Photos.PHPhotosError.Code
    static invalidResource: Photos.PHPhotosError.Code
    static missingResource: Photos.PHPhotosError.Code
    static notEnoughSpace: Photos.PHPhotosError.Code
    static requestNotSupportedForAsset: Photos.PHPhotosError.Code
    static accessRestricted: Photos.PHPhotosError.Code
    static accessUserDenied: Photos.PHPhotosError.Code
    static libraryInFileProviderSyncRoot: Photos.PHPhotosError.Code
    static persistentChangeTokenExpired: Photos.PHPhotosError.Code
    static persistentChangeDetailsUnavailable: Photos.PHPhotosError.Code
    static invalid: Photos.PHPhotosError.Code
}