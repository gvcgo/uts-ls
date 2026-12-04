export namespace UIGestureRecognizer{
    /**
     * Constants that represent the current state a gesture recognizer is in.
     */
    export enum State{
        possible,
        began,
        changed,
        ended,
        cancelled,
        failed,
    }
}