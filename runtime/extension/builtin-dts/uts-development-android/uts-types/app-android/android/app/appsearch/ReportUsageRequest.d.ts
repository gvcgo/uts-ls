import Builder from '../../../android/app/appsearch/ReportUsageRequest/Builder';
import Class from '../../../java/lang/Class';
export default class ReportUsageRequest {
    public static class: Class<ReportUsageRequest>;
    static Builder: typeof Builder;
    public constructor();
    public getDocumentId(): string;
    public getUsageTimestampMillis(): number;
    public getNamespace(): string;
}
