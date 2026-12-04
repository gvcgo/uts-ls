import Context from '../../../../android/content/Context';
import VcnConfig from '../../../../android/net/vcn/VcnConfig';
import Class from '../../../../java/lang/Class';
import VcnGatewayConnectionConfig from '../../../../android/net/vcn/VcnGatewayConnectionConfig';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public addGatewayConnectionConfig(param0: VcnGatewayConnectionConfig): Builder;
    public build(): VcnConfig;
}
