export namespace URLSessionTaskMetrics{
    /**
     * The manner in which a resource is fetched.
     */
    export enum ResourceFetchType{
        unknown,
        networkLoad,
        serverPush,
        localCache,
    }
}