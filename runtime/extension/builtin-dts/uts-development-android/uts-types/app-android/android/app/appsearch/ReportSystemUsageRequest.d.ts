import Builder from '../../../android/app/appsearch/ReportSystemUsageRequest/Builder';
import Class from '../../../java/lang/Class';
export default class ReportSystemUsageRequest {
    public static class: Class<ReportSystemUsageRequest>;
    static Builder: typeof Builder;
    public constructor();
    public getDocumentId(): string;
    public getUsageTimestampMillis(): number;
    public getDatabaseName(): string;
    public getNamespace(): string;
    public getPackageName(): string;
}
