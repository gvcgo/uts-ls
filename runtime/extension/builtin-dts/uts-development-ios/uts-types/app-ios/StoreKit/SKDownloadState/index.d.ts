/**
 * The states that a download operation can be in.
 */
export enum SKDownloadState{
    waiting,
    active,
    paused,
    finished,
    failed,
    cancelled,
}