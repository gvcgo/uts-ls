import ReportUsageRequest from '../../../../android/app/appsearch/ReportUsageRequest';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string);
    public setUsageTimestampMillis(param0: number): Builder;
    public build(): ReportUsageRequest;
}
