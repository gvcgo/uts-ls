import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Builder from '../../../android/net/vcn/VcnGatewayConnectionConfig/Builder';
export default class VcnGatewayConnectionConfig {
    public static class: Class<VcnGatewayConnectionConfig>;
    static Builder: typeof Builder;
    public constructor();
    public getGatewayConnectionName(): string;
    public getMaxMtu(): number;
    public equals(param0: Object): boolean;
    public getExposedCapabilities(): number[];
    public getRetryIntervalsMillis(): number[];
    public hashCode(): number;
}
