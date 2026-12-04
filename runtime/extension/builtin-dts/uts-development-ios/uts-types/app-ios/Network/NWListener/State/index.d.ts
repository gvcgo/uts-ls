export namespace NWListener{
    /**
     * States indicating whether a listener is able to accept incoming connections.
     */
    export enum State{
        setup,
        waiting,
        ready,
        failed,
        cancelled,
    }
}