export namespace LocalizedStringResource{
    /**
     * The location of a bundle to use for looking up localized strings, such as the main bundle, or a bundle at a specific file URL.
     */
    export enum BundleDescription{
        main,
        forClass,
        atURL,
    }
}