/**
 * The type of a report that describes the origin of a diagnosis.
 */
export enum ENDiagnosisReportType{
    unknown,
    confirmedTest,
    confirmedClinicalDiagnosis,
    selfReported,
    recursive,
    revoked,
}