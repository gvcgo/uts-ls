import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import ClassWriter from '../../../../../com/alibaba/fastjson/asm/ClassWriter';
import Label from '../../../../../com/alibaba/fastjson/asm/Label';
import FieldInfo from '../../../../../com/alibaba/fastjson/util/FieldInfo';
import JavaBeanInfo from '../../../../../com/alibaba/fastjson/util/JavaBeanInfo';
import Context from '../../../../../com/alibaba/fastjson/parser/deserializer/ASMDeserializerFactory/Context';
import AtomicLong from '../../../../../java/util/concurrent/atomic/AtomicLong';
import MethodVisitor from '../../../../../com/alibaba/fastjson/asm/MethodVisitor';
import ASMClassLoader from '../../../../../com/alibaba/fastjson/util/ASMClassLoader';
import Opcodes from '../../../../../com/alibaba/fastjson/asm/Opcodes';
import Class from '../../../../../java/lang/Class';
import ClassLoader from '../../../../../java/lang/ClassLoader';
import ParserConfig from '../../../../../com/alibaba/fastjson/parser/ParserConfig';
export default class ASMDeserializerFactory implements Opcodes {
    public static class: Class<ASMDeserializerFactory>;
    protected seed: AtomicLong;
    public classLoader: ASMClassLoader;
    public static JSONLexerBase: string;
    public static DefaultJSONParser: string;
    public constructor(param0: ClassLoader);
    public createJavaBeanDeserializer(param0: ParserConfig, param1: JavaBeanInfo): ObjectDeserializer;
}
