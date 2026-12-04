import Throwable from '../../../java/lang/Throwable';
import JsonParseException from '../../../com/google/gson/JsonParseException';
import Class from '../../../java/lang/Class';
export default class JsonSyntaxException extends JsonParseException {
    public static class: Class<JsonSyntaxException>;
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
