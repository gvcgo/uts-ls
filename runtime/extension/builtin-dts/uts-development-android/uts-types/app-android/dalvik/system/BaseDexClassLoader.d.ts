import Package from '../../java/lang/Package';
import Enumeration from '../../java/util/Enumeration';
import URL from '../../java/net/URL';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import File from '../../java/io/File';
export default class BaseDexClassLoader extends ClassLoader {
    public static class: Class<BaseDexClassLoader>;
    public constructor(param0: string, param1: File, param2: string, param3: ClassLoader);
    protected findClass(param0: string): Class<any>;
    protected getPackage(param0: string): Package;
    protected findResources(param0: string): Enumeration<any>;
    public toString(): string;
    public findLibrary(param0: string): string;
    protected findResource(param0: string): URL;
}
