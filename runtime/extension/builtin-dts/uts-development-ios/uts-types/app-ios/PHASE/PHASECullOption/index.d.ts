/**
 * The actions the engine takes when it culls sound.
 */
export enum PHASECullOption{
    terminate,
    sleepWakeAtZero,
    sleepWakeAtRandomOffset,
    sleepWakeAtRealtimeOffset,
    doNotCull,
}