import Uri from '../../../../../android/net/Uri';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addNameParameter(param0: string): Builder;
    public setLimit(param0: number): Builder;
    public build(): Uri;
    public setContactId(param0: number): Builder;
}
