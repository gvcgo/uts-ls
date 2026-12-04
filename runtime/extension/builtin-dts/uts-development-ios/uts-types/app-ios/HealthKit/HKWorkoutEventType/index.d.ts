/**
 * Constants that represent events occurring during a workout.
 */
export enum HKWorkoutEventType{
    pause,
    resume,
    lap,
    marker,
    motionPaused,
    motionResumed,
    segment,
    pauseOrResumeRequest,
}