import ReportSystemUsageRequest from '../../../../android/app/appsearch/ReportSystemUsageRequest';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string, param2: string, param3: string);
    public setUsageTimestampMillis(param0: number): Builder;
    public build(): ReportSystemUsageRequest;
}
