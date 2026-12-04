import ProtectionDomain from '../../../../java/security/ProtectionDomain';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
import ClassLoader from '../../../../java/lang/ClassLoader';
export default class ASMClassLoader extends ClassLoader {
    public static class: Class<ASMClassLoader>;
    public constructor();
    public constructor(param0: ClassLoader);
    public defineClassPublic(param0: string, param1: number[], param2: number, param3: number): Class<any>;
    protected loadClass(param0: string, param1: boolean): Class<any>;
    public isExternalClass(param0: Class<any>): boolean;
    public loadClass(param0: string): Class<any>;
    public static getParentClassLoader(): ClassLoader;
}
