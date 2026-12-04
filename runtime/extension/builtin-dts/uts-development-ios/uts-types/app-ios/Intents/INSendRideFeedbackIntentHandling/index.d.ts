import * as Intents from 'Intents';

export interface INSendRideFeedbackIntentHandling<INSendRideFeedbackIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel sendRideFeedback
     * @paramLabel completion
     */
    handle<INSendRideFeedbackIntentHandling>(sendRideFeedback: Intents.INSendRideFeedbackIntent, completion: (param0: (Intents.INSendRideFeedbackIntentResponse))=> void): void;
    /**
     * @paramLabel sendRideFeedback
     */
    handle<INSendRideFeedbackIntentHandling>(sendRideFeedback: Intents.INSendRideFeedbackIntent): Intents.INSendRideFeedbackIntentResponse;
    /**
     * @paramLabel sendRideFeedback
     * @paramLabel completion
     */
    confirm<INSendRideFeedbackIntentHandling>(sendRideFeedback: Intents.INSendRideFeedbackIntent, completion: (param0: (Intents.INSendRideFeedbackIntentResponse))=> void): void;
    /**
     * @paramLabel sendRideFeedback
     */
    confirm<INSendRideFeedbackIntentHandling>(sendRideFeedback: Intents.INSendRideFeedbackIntent): Intents.INSendRideFeedbackIntentResponse;
}