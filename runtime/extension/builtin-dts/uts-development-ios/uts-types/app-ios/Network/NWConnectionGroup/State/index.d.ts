export namespace NWConnectionGroup{
    /**
     * States that indicate whether you can use a connection group to send and receive messages.
     */
    export enum State{
        setup,
        waiting,
        ready,
        failed,
        cancelled,
    }
}