import TypeToken from '../../../../../com/google/gson/reflect/TypeToken';
import ConstructorConstructor from '../../../../../com/google/gson/internal/ConstructorConstructor';
import Gson from '../../../../../com/google/gson/Gson';
import JsonAdapter from '../../../../../com/google/gson/annotations/JsonAdapter';
import Class from '../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class JsonAdapterAnnotationTypeAdapterFactory implements TypeAdapterFactory {
    public static class: Class<JsonAdapterAnnotationTypeAdapterFactory>;
    public constructor(param0: ConstructorConstructor);
    public getTypeAdapter(param0: ConstructorConstructor, param1: Gson, param2: TypeToken<any>, param3: JsonAdapter): TypeAdapter<any>;
    public create<T>(param0: Gson, param1: TypeToken<any>): TypeAdapter<any>;
}
