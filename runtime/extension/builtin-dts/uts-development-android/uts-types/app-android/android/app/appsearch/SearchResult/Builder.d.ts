import Class from '../../../../java/lang/Class';
import GenericDocument from '../../../../android/app/appsearch/GenericDocument';
import MatchInfo from '../../../../android/app/appsearch/SearchResult/MatchInfo';
import SearchResult from '../../../../android/app/appsearch/SearchResult';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string);
    public setGenericDocument(param0: GenericDocument): Builder;
    public build(): SearchResult;
    public addMatchInfo(param0: MatchInfo): Builder;
    public setRankingSignal(param0: number): Builder;
}
