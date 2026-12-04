import ProxySelector from '../../../../../java/net/ProxySelector';
import List from '../../../../../java/util/List';
import SocketAddress from '../../../../../java/net/SocketAddress';
import IOException from '../../../../../java/io/IOException';
import Class from '../../../../../java/lang/Class';
import URI from '../../../../../java/net/URI';
export default class NullProxySelector extends ProxySelector {
    public static class: Class<NullProxySelector>;
    public constructor();
    public connectFailed(param0: URI, param1: SocketAddress, param2: IOException): void;
    public select(param0: URI): List<any>;
}
