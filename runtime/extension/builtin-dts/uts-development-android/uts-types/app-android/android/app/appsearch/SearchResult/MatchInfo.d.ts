import CharSequence from '../../../../java/lang/CharSequence';
import MatchRange from '../../../../android/app/appsearch/SearchResult/MatchRange';
import Builder from '../../../../android/app/appsearch/SearchResult/MatchInfo/Builder';
import Class from '../../../../java/lang/Class';
export default class MatchInfo {
    public static class: Class<MatchInfo>;
    static Builder: typeof Builder;
    public constructor();
    public getFullText(): string;
    public getSnippetRange(): MatchRange;
    public getExactMatchRange(): MatchRange;
    public getSnippet(): CharSequence;
    public getExactMatch(): CharSequence;
    public getPropertyPath(): string;
}
