import { OperationType } from '../../../com/alibaba/fastjson/JSONPatch/OperationType';
import Operation from '../../../com/alibaba/fastjson/JSONPatch/Operation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class JSONPatch {
    public static class: Class<JSONPatch>;
    static OperationType: typeof OperationType;
    static Operation: typeof Operation;
    public constructor();
    public static apply(param0: string, param1: string): string;
    public static apply(param0: Object, param1: string): Object;
}
