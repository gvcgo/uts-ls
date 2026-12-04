import InetAddress from '../../../../java/net/InetAddress';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class IkeTrafficSelector {
    public static class: Class<IkeTrafficSelector>;
    public startPort: number;
    public startingAddress: InetAddress;
    public endingAddress: InetAddress;
    public endPort: number;
    public constructor(param0: number, param1: number, param2: InetAddress, param3: InetAddress);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
