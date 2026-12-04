import * as Intents from 'Intents';

export interface INEndWorkoutIntentHandling<INEndWorkoutIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INEndWorkoutIntentHandling>(intent: Intents.INEndWorkoutIntent, completion: (param0: (Intents.INEndWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INEndWorkoutIntentHandling>(intent: Intents.INEndWorkoutIntent): Intents.INEndWorkoutIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INEndWorkoutIntentHandling>(intent: Intents.INEndWorkoutIntent, completion: (param0: (Intents.INEndWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INEndWorkoutIntentHandling>(intent: Intents.INEndWorkoutIntent): Intents.INEndWorkoutIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutName<INEndWorkoutIntentHandling>(_for: Intents.INEndWorkoutIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutName<INEndWorkoutIntentHandling>(_for: Intents.INEndWorkoutIntent): Intents.INSpeakableStringResolutionResult;
}