import * as Intents from 'Intents';

export interface INCancelWorkoutIntentHandling<INCancelWorkoutIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INCancelWorkoutIntentHandling>(intent: Intents.INCancelWorkoutIntent, completion: (param0: (Intents.INCancelWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INCancelWorkoutIntentHandling>(intent: Intents.INCancelWorkoutIntent): Intents.INCancelWorkoutIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INCancelWorkoutIntentHandling>(intent: Intents.INCancelWorkoutIntent, completion: (param0: (Intents.INCancelWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INCancelWorkoutIntentHandling>(intent: Intents.INCancelWorkoutIntent): Intents.INCancelWorkoutIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutName<INCancelWorkoutIntentHandling>(_for: Intents.INCancelWorkoutIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutName<INCancelWorkoutIntentHandling>(_for: Intents.INCancelWorkoutIntent): Intents.INSpeakableStringResolutionResult;
}