export namespace NWBrowser{
    /**
     * States indicating whether a browser is able to discover services.
     */
    export enum State{
        setup,
        ready,
        failed,
        cancelled,
        waiting,
    }
}