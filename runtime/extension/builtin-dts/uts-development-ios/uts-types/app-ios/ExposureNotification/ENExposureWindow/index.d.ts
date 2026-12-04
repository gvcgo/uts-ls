import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as ExposureNotification from 'ExposureNotification';

/**
 * A set of scan events from observed beacons within a time span.
 */
export class ENExposureWindow extends ObjectiveC.NSObject{
    /**
     * The transmitting device’s calibration confidence.
     */
    calibrationConfidence: ExposureNotification.ENCalibrationConfidence
    /**
     * The date that the exposure occurred.
     */
    date: Foundation.Date
    /**
     * The report type of the observed diagnosis.
     */
    diagnosisReportType: ExposureNotification.ENDiagnosisReportType
    /**
     * How infectious the user is, based on the number of days since the onset of symptoms.
     */
    infectiousness: ExposureNotification.ENInfectiousness
    /**
     * An array of scans corresponding to a beacon associated with an exposure.
     */
    scanInstances: ExposureNotification.ENScanInstance[]
    /**
     * The variant of concern associated with this user.
     */
    variantOfConcernType: ExposureNotification.ENVariantOfConcernType
    constructor();
}