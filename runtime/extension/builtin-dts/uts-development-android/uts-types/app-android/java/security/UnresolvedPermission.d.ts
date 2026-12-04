import Certificate from '../../java/security/cert/Certificate';
import Permission from '../../java/security/Permission';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class UnresolvedPermission extends Permission implements Serializable {
    public static class: Class<UnresolvedPermission>;
    public constructor(param0: string, param1: string, param2: string, param3: Certificate[]);
    public getActions(): string;
    public implies(param0: Permission): boolean;
    public getUnresolvedName(): string;
    public getUnresolvedActions(): string;
    public getUnresolvedType(): string;
    public getUnresolvedCerts(): Certificate[];
}
