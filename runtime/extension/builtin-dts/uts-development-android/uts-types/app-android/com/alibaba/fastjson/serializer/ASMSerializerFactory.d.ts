import SerializeBeanInfo from '../../../../com/alibaba/fastjson/serializer/SerializeBeanInfo';
import Label from '../../../../com/alibaba/fastjson/asm/Label';
import Context from '../../../../com/alibaba/fastjson/serializer/ASMSerializerFactory/Context';
import FieldInfo from '../../../../com/alibaba/fastjson/util/FieldInfo';
import AtomicLong from '../../../../java/util/concurrent/atomic/AtomicLong';
import MethodVisitor from '../../../../com/alibaba/fastjson/asm/MethodVisitor';
import ASMClassLoader from '../../../../com/alibaba/fastjson/util/ASMClassLoader';
import Opcodes from '../../../../com/alibaba/fastjson/asm/Opcodes';
import Class from '../../../../java/lang/Class';
import JavaBeanSerializer from '../../../../com/alibaba/fastjson/serializer/JavaBeanSerializer';
export default class ASMSerializerFactory implements Opcodes {
    public static class: Class<ASMSerializerFactory>;
    protected classLoader: ASMClassLoader;
    public static JavaBeanSerializer: string;
    public static SerialContext_desc: string;
    public static SerializeWriter: string;
    public static SerializeWriter_desc: string;
    public static JavaBeanSerializer_desc: string;
    public static ObjectSerializer_desc: string;
    public static SerializeFilterable_desc: string;
    public static JSONSerializer: string;
    public static ObjectSerializer: string;
    public constructor();
    public createJavaBeanSerializer(param0: SerializeBeanInfo): JavaBeanSerializer;
}
