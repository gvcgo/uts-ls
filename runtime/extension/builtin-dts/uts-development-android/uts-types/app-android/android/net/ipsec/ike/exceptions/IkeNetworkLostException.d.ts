import IkeNonProtocolException from '../../../../../android/net/ipsec/ike/exceptions/IkeNonProtocolException';
import Class from '../../../../../java/lang/Class';
import Network from '../../../../../android/net/Network';
export default class IkeNetworkLostException extends IkeNonProtocolException {
    public static class: Class<IkeNetworkLostException>;
    public constructor(param0: Network);
    public getNetwork(): Network;
}
