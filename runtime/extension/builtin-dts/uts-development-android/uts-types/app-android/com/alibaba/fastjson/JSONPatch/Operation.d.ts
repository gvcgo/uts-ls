import { OperationType } from '../../../../com/alibaba/fastjson/JSONPatch/OperationType';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Operation {
    public static class: Class<Operation>;
    public type: OperationType;
    public value: Object;
    public from: string;
    public path: string;
    public constructor();
}
