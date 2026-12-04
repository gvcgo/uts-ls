import List from '../../../../../java/util/List';
import Class from '../../../../../java/lang/Class';
import SubscribeConfig from '../../../../../android/net/wifi/aware/SubscribeConfig';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setServiceSpecificInfo(param0: number[]): Builder;
    public build(): SubscribeConfig;
    public setTtlSec(param0: number): Builder;
    public setMaxDistanceMm(param0: number): Builder;
    public setMatchFilter(param0: List<any>): Builder;
    public setSubscribeType(param0: number): Builder;
    public setTerminateNotificationEnabled(param0: boolean): Builder;
    public setServiceName(param0: string): Builder;
    public setMinDistanceMm(param0: number): Builder;
}
