import Class from '../../../java/lang/Class';
import Number from '../../../java/lang/Number';
import JsonReader from '../../../com/google/gson/stream/JsonReader';
export default interface ToNumberStrategy {
    readNumber(param0: JsonReader): Number;
}
