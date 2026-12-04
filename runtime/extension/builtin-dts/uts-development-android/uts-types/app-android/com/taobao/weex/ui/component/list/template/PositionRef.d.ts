import CellRenderState from '../../../../../../../com/taobao/weex/ui/component/list/template/CellRenderState';
import JSONAware from '../../../../../../../com/alibaba/fastjson/JSONAware';
import Class from '../../../../../../../java/lang/Class';
import Number from '../../../../../../../java/lang/Number';
export default class PositionRef extends Number implements JSONAware {
    public static class: Class<PositionRef>;
    public constructor(param0: CellRenderState);
    public toString(): string;
    public doubleValue(): number;
    public toJSONString(): string;
    public intValue(): number;
    public longValue(): number;
    public floatValue(): number;
}
