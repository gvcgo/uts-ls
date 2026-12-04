import * as ObjectiveC from 'ObjectiveC';
import * as ExposureNotification from 'ExposureNotification';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The incident information related to a potential exposure.
 */
export class ENExposureInfo extends ObjectiveC.NSObject{
    /**
     * An array of durations at specific radio signal attenuations.
     */
    attenuationDurations: Foundation.NSNumber[]
    /**
     * The attenutation risk level value for the exposure.
     */
    attenuationValue: Swift.UInt8
    /**
     * The date the exposure occurred.
     */
    date: Foundation.Date
    /**
     * The number of days since the onset of symptoms.
     */
    daysSinceOnsetOfSymptoms: Swift.Int
    /**
     * The method used to report the positive diagnosis.
     */
    diagnosisReportType: ExposureNotification.ENDiagnosisReportType
    /**
     * The length of time that the contact was in proximity to the user. 
     */
    duration: Swift.Double
    /**
     * The metadata associated with the exposure information.
     */
    metadata: 
    /**
     * The value that represents the total risk score the framework calculates for this exposure incident.  
     */
    totalRiskScore: Swift.UInt8
    /**
     * The value that represents the full-range total risk score the framework calculates for this exposure incident. 
     */
    totalRiskScoreFullRange: Swift.Double
    /**
     * The transmission risk associated with a diagnosis key.
     */
    transmissionRiskLevel: Swift.UInt8
    constructor();
}