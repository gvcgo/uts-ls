export namespace PHPhotosError{
    export enum Code{
        internalError,
        userCancelled,
        libraryVolumeOffline,
        relinquishingLibraryBundleToWriter,
        switchingSystemPhotoLibrary,
        networkAccessRequired,
        networkError,
        identifierNotFound,
        multipleIdentifiersFound,
        changeNotSupported,
        operationInterrupted,
        invalidResource,
        missingResource,
        notEnoughSpace,
        requestNotSupportedForAsset,
        accessRestricted,
        accessUserDenied,
        libraryInFileProviderSyncRoot,
        persistentChangeTokenExpired,
        persistentChangeDetailsUnavailable,
    }
}