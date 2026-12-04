import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import Map from '../../../../../java/util/Map';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import ContextObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ContextObjectDeserializer';
export default class MapDeserializer extends ContextObjectDeserializer implements ObjectDeserializer {
    public static class: Class<MapDeserializer>;
    public static instance: MapDeserializer;
    public constructor();
    public createMap(param0: Type): Map<any, any>;
    public getFastMatchToken(): number;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: string, param4: number): Object;
    public createMap(param0: Type, param1: number): Map<any, any>;
    protected deserialze(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Map<any, any>): Object;
    protected deserialze(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Map<any, any>, param4: number): Object;
    public static parseMap(param0: DefaultJSONParser, param1: Map<any, any>, param2: Type, param3: Object): Map<any, any>;
    public static parseMap(param0: DefaultJSONParser, param1: Map<any, any>, param2: Type, param3: Object, param4: number): Map<any, any>;
    public static parseMap(param0: DefaultJSONParser, param1: Map<any, any>, param2: Type, param3: Type, param4: Object): Object;
}
