import TrafficDescriptor from '../../../../android/telephony/data/TrafficDescriptor';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setOsAppId(param0: number[]): Builder;
    public build(): TrafficDescriptor;
    public setDataNetworkName(param0: string): Builder;
}
