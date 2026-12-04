import JsonElement from '../../../com/google/gson/JsonElement';
import Type from '../../../java/lang/reflect/Type';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface JsonDeserializationContext {
    deserialize<T>(param0: JsonElement, param1: Type): Object;
}
