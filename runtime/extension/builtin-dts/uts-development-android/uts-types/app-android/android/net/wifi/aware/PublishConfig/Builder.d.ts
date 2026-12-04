import List from '../../../../../java/util/List';
import PublishConfig from '../../../../../android/net/wifi/aware/PublishConfig';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setServiceSpecificInfo(param0: number[]): Builder;
    public setMatchFilter(param0: List<any>): Builder;
    public setTerminateNotificationEnabled(param0: boolean): Builder;
    public build(): PublishConfig;
    public setServiceName(param0: string): Builder;
    public setTtlSec(param0: number): Builder;
    public setPublishType(param0: number): Builder;
    public setRangingEnabled(param0: boolean): Builder;
}
