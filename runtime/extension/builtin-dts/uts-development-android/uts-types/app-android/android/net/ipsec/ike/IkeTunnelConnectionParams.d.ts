import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import IkeSessionParams from '../../../../android/net/ipsec/ike/IkeSessionParams';
import TunnelModeChildSessionParams from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams';
export default class IkeTunnelConnectionParams {
    public static class: Class<IkeTunnelConnectionParams>;
    public constructor(param0: IkeSessionParams, param1: TunnelModeChildSessionParams);
    public getIkeSessionParams(): IkeSessionParams;
    public equals(param0: Object): boolean;
    public getTunnelModeChildSessionParams(): TunnelModeChildSessionParams;
    public hashCode(): number;
}
