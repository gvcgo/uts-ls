import IkeTunnelConnectionParams from '../../../../android/net/ipsec/ike/IkeTunnelConnectionParams';
import Class from '../../../../java/lang/Class';
import VcnGatewayConnectionConfig from '../../../../android/net/vcn/VcnGatewayConnectionConfig';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: IkeTunnelConnectionParams);
    public setMaxMtu(param0: number): Builder;
    public setRetryIntervalsMillis(param0: number[]): Builder;
    public addExposedCapability(param0: number): Builder;
    public build(): VcnGatewayConnectionConfig;
    public removeExposedCapability(param0: number): Builder;
}
