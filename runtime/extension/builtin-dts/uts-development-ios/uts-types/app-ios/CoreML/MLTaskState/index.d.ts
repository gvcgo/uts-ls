/**
 * The state of a machine learning task.
 */
export enum MLTaskState{
    suspended,
    running,
    cancelling,
    completed,
    failed,
}