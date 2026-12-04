import Type from '../../../../java/lang/reflect/Type';
import FieldInfo from '../../../../com/alibaba/fastjson/util/FieldInfo';
import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
import Field from '../../../../java/lang/reflect/Field';
import Method from '../../../../java/lang/reflect/Method';
export default class BeanContext {
    public static class: Class<BeanContext>;
    public constructor(param0: Class<any>, param1: FieldInfo);
    public getFieldClass(): Class<any>;
    public getName(): string;
    public getAnnation<T>(param0: Class<any>): Annotation;
    public getLabel(): string;
    public getFieldType(): Type;
    public getFeatures(): number;
    public getBeanClass(): Class<any>;
    public getFormat(): string;
    public getField(): Field;
    public isJsonDirect(): boolean;
    public getMethod(): Method;
}
