import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INRideCompletionStatus extends ObjectiveC.NSObject{
    static completed(): INRideCompletionStatus;
    /**
     * @paramLabel settled
     */
    static completed(settled: Intents.INCurrencyAmount): INRideCompletionStatus;
    /**
     * @paramLabel outstanding
     */
    static completed(outstanding: Intents.INCurrencyAmount): INRideCompletionStatus;
    /**
     * @paramLabel feedbackType
     */
    static completed(feedbackType: Intents.INRideFeedbackTypeOptions): INRideCompletionStatus;
    static canceledByService(): INRideCompletionStatus;
    static canceledByUser(): INRideCompletionStatus;
    static canceledMissedPickup(): INRideCompletionStatus;
    completionUserActivity: Foundation.NSUserActivity
    isCompleted: Swift.Bool
    isCanceled: Swift.Bool
    isMissedPickup: Swift.Bool
    paymentAmount: Intents.INCurrencyAmount
    feedbackType: Intents.INRideFeedbackTypeOptions
    isOutstanding: Swift.Bool
    defaultTippingOptions: Swift.Set<Intents.INCurrencyAmount>
}