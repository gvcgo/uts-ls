import * as AutomaticAssessmentConfiguration from 'AutomaticAssessmentConfiguration';

/**
 * An interface that the session uses to provide information about session state changes to a delegate.
 */
export interface AEAssessmentSessionDelegate<AEAssessmentSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the session started.
     * @paramLabel _
     */
    assessmentSessionDidBegin<AEAssessmentSessionDelegate>(param1: AutomaticAssessmentConfiguration.AEAssessmentSession): void;
    /**
     * Tells the delegate that a configuration update failed.
     * @paramLabel _
     * @paramLabel failedToBeginWithError
     */
    assessmentSession<AEAssessmentSessionDelegate>(param1: AutomaticAssessmentConfiguration.AEAssessmentSession, failedToBeginWithError: Error): void;
    /**
     * Tells the delegate that a configuration update failed.
     * @paramLabel _
     * @paramLabel wasInterruptedWithError
     */
    assessmentSession<AEAssessmentSessionDelegate>(param1: AutomaticAssessmentConfiguration.AEAssessmentSession, wasInterruptedWithError: Error): void;
    /**
     * Tells the delegate that the session ended.
     * @paramLabel _
     */
    assessmentSessionDidEnd<AEAssessmentSessionDelegate>(param1: AutomaticAssessmentConfiguration.AEAssessmentSession): void;
}