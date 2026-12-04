import List from '../../../../java/util/List';
import Builder from '../../../../android/net/ipsec/ike/ChildSessionConfiguration/Builder';
import Class from '../../../../java/lang/Class';
export default class ChildSessionConfiguration {
    public static class: Class<ChildSessionConfiguration>;
    static Builder: typeof Builder;
    public constructor();
    public getInboundTrafficSelectors(): List<any>;
    public getOutboundTrafficSelectors(): List<any>;
}
