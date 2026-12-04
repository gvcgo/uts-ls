import Bundle from '../../android/os/Bundle';
import Uri from '../../android/net/Uri';
import CancellationSignal from '../../android/os/CancellationSignal';
import Class from '../../java/lang/Class';
import ContentValues from '../../android/content/ContentValues';
import ContentProvider from '../../android/content/ContentProvider';
import Cursor from '../../android/database/Cursor';
export default class SearchRecentSuggestionsProvider extends ContentProvider {
    public static class: Class<SearchRecentSuggestionsProvider>;
    public static DATABASE_MODE_2LINES: number;
    public static DATABASE_MODE_QUERIES: number;
    public constructor();
    public onCreate(): boolean;
    public insert(param0: Uri, param1: ContentValues): Uri;
    public update(param0: Uri, param1: ContentValues, param2: Bundle): number;
    public getType(param0: Uri): string;
    public update(param0: Uri, param1: ContentValues, param2: string, param3: string[]): number;
    public query(param0: Uri, param1: string[], param2: string, param3: string[], param4: string, param5: CancellationSignal): Cursor;
    public delete(param0: Uri, param1: Bundle): number;
    protected setupSuggestions(param0: string, param1: number): void;
    public delete(param0: Uri, param1: string, param2: string[]): number;
    public query(param0: Uri, param1: string[], param2: string, param3: string[], param4: string): Cursor;
    public query(param0: Uri, param1: string[], param2: Bundle, param3: CancellationSignal): Cursor;
    public insert(param0: Uri, param1: ContentValues, param2: Bundle): Uri;
}
