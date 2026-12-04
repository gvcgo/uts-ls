import * as Intents from 'Intents';

export interface INGetCarPowerLevelStatusIntentHandling<INGetCarPowerLevelStatusIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INGetCarPowerLevelStatusIntentHandling>(intent: Intents.INGetCarPowerLevelStatusIntent, completion: (param0: (Intents.INGetCarPowerLevelStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INGetCarPowerLevelStatusIntentHandling>(intent: Intents.INGetCarPowerLevelStatusIntent): Intents.INGetCarPowerLevelStatusIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel to
     */
    startSendingUpdates<INGetCarPowerLevelStatusIntentHandling>(_for: Intents.INGetCarPowerLevelStatusIntent, to: Intents.INGetCarPowerLevelStatusIntentResponseObserver): void;
    /**
     * @paramLabel for
     */
    stopSendingUpdates<INGetCarPowerLevelStatusIntentHandling>(_for: Intents.INGetCarPowerLevelStatusIntent): void;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INGetCarPowerLevelStatusIntentHandling>(intent: Intents.INGetCarPowerLevelStatusIntent, completion: (param0: (Intents.INGetCarPowerLevelStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INGetCarPowerLevelStatusIntentHandling>(intent: Intents.INGetCarPowerLevelStatusIntent): Intents.INGetCarPowerLevelStatusIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INGetCarPowerLevelStatusIntentHandling>(_for: Intents.INGetCarPowerLevelStatusIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INGetCarPowerLevelStatusIntentHandling>(_for: Intents.INGetCarPowerLevelStatusIntent): Intents.INSpeakableStringResolutionResult;
}