import List from '../../java/util/List';
import SocketAddress from '../../java/net/SocketAddress';
import IOException from '../../java/io/IOException';
import Class from '../../java/lang/Class';
import URI from '../../java/net/URI';
export default class ProxySelector {
    public static class: Class<ProxySelector>;
    public constructor();
    public connectFailed(param0: URI, param1: SocketAddress, param2: IOException): void;
    public select(param0: URI): List<any>;
    public static getDefault(): ProxySelector;
    public static setDefault(param0: ProxySelector): void;
}
