import Permission from '../../java/security/Permission';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class SocketPermission extends Permission implements Serializable {
    public static class: Class<SocketPermission>;
    public constructor(param0: string, param1: string);
    public getActions(): string;
    public implies(param0: Permission): boolean;
}
