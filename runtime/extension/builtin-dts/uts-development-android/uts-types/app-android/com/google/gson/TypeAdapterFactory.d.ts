import TypeToken from '../../../com/google/gson/reflect/TypeToken';
import Gson from '../../../com/google/gson/Gson';
import Class from '../../../java/lang/Class';
import TypeAdapter from '../../../com/google/gson/TypeAdapter';
export default interface TypeAdapterFactory {
    create<T>(param0: Gson, param1: TypeToken<any>): TypeAdapter<any>;
}
