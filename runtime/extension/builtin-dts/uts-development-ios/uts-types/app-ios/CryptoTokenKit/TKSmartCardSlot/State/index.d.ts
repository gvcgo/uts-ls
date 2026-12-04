export namespace TKSmartCardSlot{
    /**
     * All smart card slot states.
     */
    export enum State{
        missing,
        empty,
        probing,
        muteCard,
        validCard,
    }
}