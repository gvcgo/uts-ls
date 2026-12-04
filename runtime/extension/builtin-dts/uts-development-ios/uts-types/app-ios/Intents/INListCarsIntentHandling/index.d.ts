import * as Intents from 'Intents';

export interface INListCarsIntentHandling<INListCarsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INListCarsIntentHandling>(intent: Intents.INListCarsIntent, completion: (param0: (Intents.INListCarsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INListCarsIntentHandling>(intent: Intents.INListCarsIntent): Intents.INListCarsIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INListCarsIntentHandling>(intent: Intents.INListCarsIntent, completion: (param0: (Intents.INListCarsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INListCarsIntentHandling>(intent: Intents.INListCarsIntent): Intents.INListCarsIntentResponse;
}