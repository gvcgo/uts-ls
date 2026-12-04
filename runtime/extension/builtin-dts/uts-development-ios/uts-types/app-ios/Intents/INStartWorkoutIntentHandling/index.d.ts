import * as Intents from 'Intents';

export interface INStartWorkoutIntentHandling<INStartWorkoutIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INStartWorkoutIntentHandling>(intent: Intents.INStartWorkoutIntent, completion: (param0: (Intents.INStartWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INStartWorkoutIntentHandling>(intent: Intents.INStartWorkoutIntent): Intents.INStartWorkoutIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INStartWorkoutIntentHandling>(intent: Intents.INStartWorkoutIntent, completion: (param0: (Intents.INStartWorkoutIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INStartWorkoutIntentHandling>(intent: Intents.INStartWorkoutIntent): Intents.INStartWorkoutIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutName<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutName<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveGoalValue<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent, _with: (param0: (Intents.INDoubleResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveGoalValue<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent): Intents.INDoubleResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutGoalUnitType<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent, _with: (param0: (Intents.INWorkoutGoalUnitTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutGoalUnitType<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent): Intents.INWorkoutGoalUnitTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveWorkoutLocationType<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent, _with: (param0: (Intents.INWorkoutLocationTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveWorkoutLocationType<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent): Intents.INWorkoutLocationTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveIsOpenEnded<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveIsOpenEnded<INStartWorkoutIntentHandling>(_for: Intents.INStartWorkoutIntent): Intents.INBooleanResolutionResult;
}