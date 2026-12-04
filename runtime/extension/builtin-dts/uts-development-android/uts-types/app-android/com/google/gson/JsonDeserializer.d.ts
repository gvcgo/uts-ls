import JsonElement from '../../../com/google/gson/JsonElement';
import Type from '../../../java/lang/reflect/Type';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import JsonDeserializationContext from '../../../com/google/gson/JsonDeserializationContext';
export default interface JsonDeserializer<T> {
    deserialize(param0: JsonElement, param1: Type, param2: JsonDeserializationContext): Object;
}
