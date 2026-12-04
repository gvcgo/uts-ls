import * as Intents from 'Intents';

export interface INResumeWorkoutIntentHandling<INResumeWorkoutIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INResumeWorkoutIntentHandling>(intent: Intents.INResumeWorkoutIntent, completion: (param0: (Intents.INResumeWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INResumeWorkoutIntentHandling>(intent: Intents.INResumeWorkoutIntent): Intents.INResumeWorkoutIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INResumeWorkoutIntentHandling>(intent: Intents.INResumeWorkoutIntent, completion: (param0: (Intents.INResumeWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INResumeWorkoutIntentHandling>(intent: Intents.INResumeWorkoutIntent): Intents.INResumeWorkoutIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutName<INResumeWorkoutIntentHandling>(_for: Intents.INResumeWorkoutIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutName<INResumeWorkoutIntentHandling>(_for: Intents.INResumeWorkoutIntent): Intents.INSpeakableStringResolutionResult;
}