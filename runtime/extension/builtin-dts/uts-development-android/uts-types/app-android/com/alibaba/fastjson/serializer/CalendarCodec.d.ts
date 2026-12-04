import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import ContextObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ContextObjectSerializer';
import DatatypeFactory from '../../../../javax/xml/datatype/DatatypeFactory';
import XMLGregorianCalendar from '../../../../javax/xml/datatype/XMLGregorianCalendar';
import ContextObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ContextObjectDeserializer';
import BeanContext from '../../../../com/alibaba/fastjson/serializer/BeanContext';
import Calendar from '../../../../java/util/Calendar';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class CalendarCodec extends ContextObjectDeserializer implements ObjectSerializer, ObjectDeserializer, ContextObjectSerializer {
    public static class: Class<CalendarCodec>;
    public static instance: CalendarCodec;
    public constructor();
    public write(param0: JSONSerializer, param1: Object, param2: BeanContext): void;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public createXMLGregorianCalendar(param0: Calendar): XMLGregorianCalendar;
    public getFastMatchToken(): number;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: string, param4: number): Object;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
