export namespace GCDualSenseAdaptiveTrigger{
    /**
     * The possible states of an adaptive trigger.
     */
    export enum Status{
        unknown,
        feedbackNoLoad,
        feedbackLoadApplied,
        weaponReady,
        weaponFiring,
        weaponFired,
        vibrationNotVibrating,
        vibrationIsVibrating,
        slopeFeedbackReady,
        slopeFeedbackApplyingLoad,
        slopeFeedbackFinished,
    }
}