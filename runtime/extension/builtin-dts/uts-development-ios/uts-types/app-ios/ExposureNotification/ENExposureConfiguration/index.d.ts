import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as ExposureNotification from 'ExposureNotification';
import * as Swift from 'Swift';

/**
 * The object that contains parameters for configuring exposure notification risk scoring behavior.
 */
export class ENExposureConfiguration extends ObjectiveC.NSObject{
    /**
     * The weight assigned to a risk level indicating the duration of the user’s exposure at immediate distance.
     */
    immediateDurationWeight: Swift.Double
    /**
     * The weight assigned to a risk level indicating the duration of the user’s exposure at close distance.
     */
    nearDurationWeight: Swift.Double
    /**
     * The weight assigned to a risk level indicating the duration of the user’s exposure at medium distance.
     */
    mediumDurationWeight: Swift.Double
    /**
     * The weight assigned to a risk level indicating the duration of the user’s exposure at a large distance.
     */
    otherDurationWeight: Swift.Double
    /**
     * The mapping between the days since onset of symptoms to the degree of infectiousness.
     */
    infectiousnessForDaysSinceOnsetOfSymptoms: 
    /**
     * The weight to apply for mild infectiousness.
     */
    infectiousnessStandardWeight: Swift.Double
    /**
     * The weight to apply for severe infectiousness.
     */
    infectiousnessHighWeight: Swift.Double
    /**
     * The weight assigned to a risk level based on a confirmed test.
     */
    reportTypeConfirmedTestWeight: Swift.Double
    /**
     * The weight assigned to a risk level based on a confirmed clinical diagnosis.
     */
    reportTypeConfirmedClinicalDiagnosisWeight: Swift.Double
    /**
     * The weight assigned to a risk level based on a self-reported diagnoisis.
     */
    reportTypeSelfReportedWeight: Swift.Double
    /**
     * The weight assigned to a risk level based on an exposure to someone exposed to someone else.
     */
    reportTypeRecursiveWeight: Swift.Double
    /**
     * The report type to map an unknown diagnosis to.
     */
    reportTypeNoneMap: ExposureNotification.ENDiagnosisReportType
    /**
     * The configurable signal-loss thresholds for calculating exposure risk.
     */
    attenuationDurationThresholds: Foundation.NSNumber[]
    /**
     * The number of days to consider when calculating the risk level.
     */
    daysSinceLastExposureThreshold: Swift.Int
    /**
     * The value that is the user’s full-range minimum risk score. 
     */
    minimumRiskScoreFullRange: Swift.Double
    /**
     * The level values for attenuation.
     */
    attenuationLevelValues: Foundation.NSNumber[]
    /**
     * The weight assigned to a score for the Bluetooth signal strength.
     */
    attenuationWeight: Swift.Double
    /**
     * The level values for days since last exposure.
     */
    daysSinceLastExposureLevelValues: Foundation.NSNumber[]
    /**
     * The weight assigned to a score for the days since the user’s exposure.
     */
    daysSinceLastExposureWeight: Swift.Double
    /**
     * The level values for duration.
     */
    durationLevelValues: Foundation.NSNumber[]
    /**
     * The weight assigned to a score for the duration of the user’s exposure.
     */
    durationWeight: Swift.Double
    /**
     * The metadata you use to configure the exposure calculations.
     */
    metadata: 
    /**
     * The value that is the user’s minimum risk score.
     */
    minimumRiskScore: Swift.UInt8
    /**
     * The level values for transmission risk.
     */
    transmissionRiskLevelValues: Foundation.NSNumber[]
    /**
     * The weight assigned to a score for the affected user’s estimated risk of transmission.
     */
    transmissionRiskWeight: Swift.Double
    constructor();
}