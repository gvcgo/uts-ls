import MatchRange from '../../../../../android/app/appsearch/SearchResult/MatchRange';
import Class from '../../../../../java/lang/Class';
import MatchInfo from '../../../../../android/app/appsearch/SearchResult/MatchInfo';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setSnippetRange(param0: MatchRange): Builder;
    public build(): MatchInfo;
    public setExactMatchRange(param0: MatchRange): Builder;
}
