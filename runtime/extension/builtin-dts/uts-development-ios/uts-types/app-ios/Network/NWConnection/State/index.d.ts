export namespace NWConnection{
    /**
     * States indicating whether a connection can be used to send and receive data.
     */
    export enum State{
        setup,
        waiting,
        preparing,
        ready,
        failed,
        cancelled,
    }
}