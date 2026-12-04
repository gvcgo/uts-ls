import PathClassLoader from '../../dalvik/system/PathClassLoader';
import Enumeration from '../../java/util/Enumeration';
import URL from '../../java/net/URL';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
export default class DelegateLastClassLoader extends PathClassLoader {
    public static class: Class<DelegateLastClassLoader>;
    public constructor(param0: string, param1: string, param2: ClassLoader);
    public constructor(param0: string, param1: ClassLoader);
    public constructor(param0: string, param1: string, param2: ClassLoader, param3: boolean);
    protected loadClass(param0: string, param1: boolean): Class<any>;
    public getResources(param0: string): Enumeration<any>;
    public getResource(param0: string): URL;
    public loadClass(param0: string): Class<any>;
}
