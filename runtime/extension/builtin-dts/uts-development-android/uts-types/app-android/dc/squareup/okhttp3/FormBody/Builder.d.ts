import List from '../../../../java/util/List';
import Charset from '../../../../java/nio/charset/Charset';
import FormBody from '../../../../dc/squareup/okhttp3/FormBody';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public constructor(param0: Charset);
    public addEncoded(param0: string, param1: string): Builder;
    public build(): FormBody;
    public add(param0: string, param1: string): Builder;
}
