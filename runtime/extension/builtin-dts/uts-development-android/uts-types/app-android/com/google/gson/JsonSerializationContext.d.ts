import JsonElement from '../../../com/google/gson/JsonElement';
import Type from '../../../java/lang/reflect/Type';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface JsonSerializationContext {
    serialize(param0: Object, param1: Type): JsonElement;
    serialize(param0: Object): JsonElement;
}
