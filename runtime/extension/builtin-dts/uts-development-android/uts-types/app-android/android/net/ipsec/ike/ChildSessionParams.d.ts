import List from '../../../../java/util/List';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ChildSessionParams {
    public static class: Class<ChildSessionParams>;
    public constructor();
    public getInboundTrafficSelectors(): List<any>;
    public equals(param0: Object): boolean;
    public getHardLifetimeSeconds(): number;
    public getSoftLifetimeSeconds(): number;
    public getOutboundTrafficSelectors(): List<any>;
    public getChildSaProposals(): List<any>;
    public hashCode(): number;
}
