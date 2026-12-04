import Context from '../../android/content/Context';
import ContentResolver from '../../android/content/ContentResolver';
import Class from '../../java/lang/Class';
export default class SearchRecentSuggestions {
    public static class: Class<SearchRecentSuggestions>;
    public static QUERIES_PROJECTION_DATE_INDEX: number;
    public static QUERIES_PROJECTION_QUERY_INDEX: number;
    public static QUERIES_PROJECTION_DISPLAY2_INDEX: number;
    public static QUERIES_PROJECTION_1LINE: string[];
    public static QUERIES_PROJECTION_2LINE: string[];
    public static QUERIES_PROJECTION_DISPLAY1_INDEX: number;
    public constructor(param0: Context, param1: string, param2: number);
    public clearHistory(): void;
    public saveRecentQuery(param0: string, param1: string): void;
    protected truncateHistory(param0: ContentResolver, param1: number): void;
}
