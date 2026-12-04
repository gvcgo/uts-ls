export namespace MTLDynamicLibraryError{
    /**
     * Error codes that Metal can generate when creating dynamic libraries.
     */
    export enum Code{
        none,
        invalidFile,
        compilationFailure,
        unresolvedInstallName,
        dependencyLoadFailure,
        unsupported,
    }
}