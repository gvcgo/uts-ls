import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AutomaticAssessmentConfiguration from 'AutomaticAssessmentConfiguration';

/**
 * A session that your app uses to protect an assessment.
 */
export class AEAssessmentSession extends ObjectiveC.NSObject{
    /**
     * A delegate to which the session provides state change updates.
     */
    delegate: AutomaticAssessmentConfiguration.AEAssessmentSessionDelegate
    /**
     * The current configuration of the session.
     */
    configuration: AutomaticAssessmentConfiguration.AEAssessmentConfiguration
    /**
     * A Boolean that indicates whether an assessment session is running.
     */
    isActive: Swift.Bool
    /**
     * Creates a new assessment session.
     * @paramLabel configuration
     */
    constructor(configuration: AutomaticAssessmentConfiguration.AEAssessmentConfiguration);
    /**
     * Starts an assessment session.
     */
    begin(): void;
    /**
     * Ends an assessment session.
     */
    end(): void;
}