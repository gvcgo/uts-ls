export namespace UITouch{
    /**
     * The phase of a touch event.
     */
    export enum Phase{
        began,
        moved,
        stationary,
        ended,
        cancelled,
        regionEntered,
        regionMoved,
        regionExited,
    }
}