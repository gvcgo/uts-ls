export namespace URLSessionTask{
    /**
     * Constants for determining the current state of a task.
     */
    export enum State{
        running,
        suspended,
        canceling,
        completed,
    }
}