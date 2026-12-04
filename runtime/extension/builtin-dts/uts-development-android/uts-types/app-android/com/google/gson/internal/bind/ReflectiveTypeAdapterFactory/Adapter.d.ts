import ObjectConstructor from '../../../../../../com/google/gson/internal/ObjectConstructor';
import Map from '../../../../../../java/util/Map';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
import JsonWriter from '../../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../../com/google/gson/TypeAdapter';
export default class Adapter<T> extends TypeAdapter {
    public static class: Class<Adapter<any>>;
    public constructor(param0: ObjectConstructor<any>, param1: Map<any, any>);
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
}
