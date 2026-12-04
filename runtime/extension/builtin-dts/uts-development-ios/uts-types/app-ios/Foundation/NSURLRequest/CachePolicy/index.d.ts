export namespace NSURLRequest{
    /**
     * The constants used to specify interaction with the cached responses.
     */
    export enum CachePolicy{
        useProtocolCachePolicy,
        reloadIgnoringLocalCacheData,
        reloadIgnoringLocalAndRemoteCacheData,
        returnCacheDataElseLoad,
        returnCacheDataDontLoad,
        reloadRevalidatingCacheData,
    }
}