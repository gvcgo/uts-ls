import { Type } from '../../java/security/KeyRep/Type';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class KeyRep implements Serializable {
    public static class: Class<KeyRep>;
    static Type: typeof Type;
    public constructor(param0: Type, param1: string, param2: string, param3: number[]);
    protected readResolve(): Object;
}
