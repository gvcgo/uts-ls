import * as ObjectiveC from 'ObjectiveC';
import * as ExposureNotification from 'ExposureNotification';
import * as Foundation from 'Foundation';

/**
 * The summary of exposure information for a single day.
 */
export class ENExposureDaySummary extends ObjectiveC.NSObject{
    /**
     * The date that the exposure occurred.
     */
    date: Foundation.Date
    /**
     * The summary of exposures with a confirmed diagnosis.
     */
    confirmedTestSummary: ExposureNotification.ENExposureSummaryItem
    /**
     * The summary of exposures from a clinically-originated diagnosis.
     */
    confirmedClinicalDiagnosisSummary: ExposureNotification.ENExposureSummaryItem
    /**
     * The summary of exposures that came from someone else who was exposed.
     */
    recursiveSummary: ExposureNotification.ENExposureSummaryItem
    /**
     * The summary of self-reported exposures.
     */
    selfReportedSummary: ExposureNotification.ENExposureSummaryItem
    /**
     * The summary of all exposures for the day.
     */
    daySummary: ExposureNotification.ENExposureSummaryItem
    constructor();
}