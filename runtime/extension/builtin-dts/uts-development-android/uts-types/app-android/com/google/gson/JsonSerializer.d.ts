import JsonElement from '../../../com/google/gson/JsonElement';
import Type from '../../../java/lang/reflect/Type';
import JsonSerializationContext from '../../../com/google/gson/JsonSerializationContext';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface JsonSerializer<T> {
    serialize(param0: Object, param1: Type, param2: JsonSerializationContext): JsonElement;
}
