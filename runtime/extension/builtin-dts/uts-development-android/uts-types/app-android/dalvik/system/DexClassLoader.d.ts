import Class from '../../java/lang/Class';
import BaseDexClassLoader from '../../dalvik/system/BaseDexClassLoader';
import ClassLoader from '../../java/lang/ClassLoader';
export default class DexClassLoader extends BaseDexClassLoader {
    public static class: Class<DexClassLoader>;
    public constructor(param0: string, param1: string, param2: string, param3: ClassLoader);
}
