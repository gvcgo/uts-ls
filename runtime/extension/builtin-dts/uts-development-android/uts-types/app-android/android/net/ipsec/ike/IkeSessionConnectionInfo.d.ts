import InetAddress from '../../../../java/net/InetAddress';
import Class from '../../../../java/lang/Class';
import Network from '../../../../android/net/Network';
export default class IkeSessionConnectionInfo {
    public static class: Class<IkeSessionConnectionInfo>;
    public constructor(param0: InetAddress, param1: InetAddress, param2: Network);
    public getNetwork(): Network;
    public getRemoteAddress(): InetAddress;
    public getLocalAddress(): InetAddress;
}
