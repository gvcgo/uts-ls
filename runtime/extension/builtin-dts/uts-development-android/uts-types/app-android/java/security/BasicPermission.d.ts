import Permission from '../../java/security/Permission';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class BasicPermission extends Permission implements Serializable {
    public static class: Class<BasicPermission>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string);
    public getActions(): string;
    public implies(param0: Permission): boolean;
}
