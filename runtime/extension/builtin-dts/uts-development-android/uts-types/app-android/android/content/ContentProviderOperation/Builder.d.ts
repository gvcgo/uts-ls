import ContentProviderOperation from '../../../android/content/ContentProviderOperation';
import Bundle from '../../../android/os/Bundle';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ContentValues from '../../../android/content/ContentValues';
export default class Builder {
    public static class: Class<Builder>;
    public withSelectionBackReference(param0: number, param1: number, param2: string): Builder;
    public withExtras(param0: Bundle): Builder;
    public withExtraBackReference(param0: string, param1: number, param2: string): Builder;
    public build(): ContentProviderOperation;
    public withExpectedCount(param0: number): Builder;
    public withValueBackReferences(param0: ContentValues): Builder;
    public withExtra(param0: string, param1: Object): Builder;
    public withYieldAllowed(param0: boolean): Builder;
    public withExtraBackReference(param0: string, param1: number): Builder;
    public withExceptionAllowed(param0: boolean): Builder;
    public withSelectionBackReference(param0: number, param1: number): Builder;
    public withValueBackReference(param0: string, param1: number): Builder;
    public withSelection(param0: string, param1: string[]): Builder;
    public withValues(param0: ContentValues): Builder;
    public withValueBackReference(param0: string, param1: number, param2: string): Builder;
    public withValue(param0: string, param1: Object): Builder;
}
