import * as Intents from 'Intents';

export interface INPauseWorkoutIntentHandling<INPauseWorkoutIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INPauseWorkoutIntentHandling>(intent: Intents.INPauseWorkoutIntent, completion: (param0: (Intents.INPauseWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INPauseWorkoutIntentHandling>(intent: Intents.INPauseWorkoutIntent): Intents.INPauseWorkoutIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INPauseWorkoutIntentHandling>(intent: Intents.INPauseWorkoutIntent, completion: (param0: (Intents.INPauseWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INPauseWorkoutIntentHandling>(intent: Intents.INPauseWorkoutIntent): Intents.INPauseWorkoutIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutName<INPauseWorkoutIntentHandling>(_for: Intents.INPauseWorkoutIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutName<INPauseWorkoutIntentHandling>(_for: Intents.INPauseWorkoutIntent): Intents.INSpeakableStringResolutionResult;
}