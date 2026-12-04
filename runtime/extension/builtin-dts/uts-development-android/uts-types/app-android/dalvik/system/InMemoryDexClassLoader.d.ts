import Class from '../../java/lang/Class';
import BaseDexClassLoader from '../../dalvik/system/BaseDexClassLoader';
import ClassLoader from '../../java/lang/ClassLoader';
import ByteBuffer from '../../java/nio/ByteBuffer';
export default class InMemoryDexClassLoader extends BaseDexClassLoader {
    public static class: Class<InMemoryDexClassLoader>;
    public constructor(param0: ByteBuffer[], param1: ClassLoader);
    public constructor(param0: ByteBuffer[], param1: string, param2: ClassLoader);
    public constructor(param0: ByteBuffer, param1: ClassLoader);
}
